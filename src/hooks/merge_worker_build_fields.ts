import { RequestInput } from "../lib/http.js";
import { BeforeCreateRequestContext, BeforeCreateRequestHook } from "./types.js";

// While abraxas pods that predate the flat build fields still serve, a request that sets only
// them gets a 202 from an old pod, which silently builds the worker from the repository root
// with no secrets. Every pod reads `backend_spec`, so mirror the flat fields into it and refuse
// a request whose two shapes disagree. Remove together with `backend_spec` (WFL-3787).
const DEPLOYMENT_SPEC_OPERATIONS = new Set([
  "create_deployment_v1_workflows_deployments_post",
  "update_deployment_v1_workflows_deployments__name__patch",
]);

const BUILD_FIELDS = ["build_directory", "dockerfile_path", "secrets"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function mergeFlatBuildFields(body: string): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return body;
  }
  if (!isRecord(parsed) || !isRecord(parsed["spec"])) {
    return body;
  }
  const spec = parsed["spec"];
  const flatFields = BUILD_FIELDS.filter((field) => field in spec);
  if (flatFields.length === 0) {
    return body;
  }
  const nested = spec["backend_spec"];
  if (nested != null && !isRecord(nested)) {
    return body;
  }
  const nestedType = isRecord(nested) ? nested["type"] : undefined;
  if (nestedType != null && nestedType !== "mistral_cloud" && nestedType !== "koyeb") {
    // The Kubernetes arm carries no build fields, so the server must answer this one.
    return body;
  }
  const merged: Record<string, unknown> = isRecord(nested) ? { ...nested } : { type: "mistral_cloud" };
  for (const field of flatFields) {
    if (field in merged && JSON.stringify(merged[field]) !== JSON.stringify(spec[field])) {
      throw new Error(
        `'spec.${field}' and 'spec.backend_spec.${field}' disagree; set the field in one shape only`,
      );
    }
    merged[field] = spec[field];
  }
  if (isRecord(nested) && JSON.stringify(merged) === JSON.stringify(nested)) {
    // The caller already sent a matching nested arm, so the body needs no change.
    return body;
  }
  return JSON.stringify({ ...parsed, spec: { ...spec, backend_spec: merged } });
}

export class MergeWorkerBuildFieldsHook implements BeforeCreateRequestHook {
  beforeCreateRequest(hookCtx: BeforeCreateRequestContext, input: RequestInput): RequestInput {
    if (!DEPLOYMENT_SPEC_OPERATIONS.has(hookCtx.operationID)) {
      return input;
    }
    const body = input.options?.body;
    if (typeof body !== "string") {
      return input;
    }
    const merged = mergeFlatBuildFields(body);
    if (merged === body) {
      return input;
    }
    return { ...input, options: { ...input.options, body: merged } };
  }
}
