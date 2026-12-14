import { describe, expect, it } from "vitest";

import {
  MergeWorkerBuildFieldsHook,
} from "../../src/hooks/merge_worker_build_fields.js";
import type { BeforeCreateRequestContext } from "../../src/hooks/types.js";

const CREATE_OP_ID = "create_deployment_v1_workflows_deployments_post";
const UPDATE_OP_ID = "update_deployment_v1_workflows_deployments__name__patch";
const OTHER_OP_ID = "get_deployment_v1_workflows_deployments__name__get";

const FLAT = {
  build_directory: "services/api",
  dockerfile_path: "docker/worker.Dockerfile",
  secrets: [{ env_var_name: "TOKEN", reference: "secret:workspace:token" }],
};

const hook = new MergeWorkerBuildFieldsHook();

function hookCtx(operationID: string): BeforeCreateRequestContext {
  return { operationID } as BeforeCreateRequestContext;
}

function input(body: unknown) {
  return {
    url: new URL("https://api.mistral.ai/v1/workflows/deployments"),
    options: { method: "POST", body: JSON.stringify(body) },
  };
}

function bodyOf(result: { options?: RequestInit | undefined }) {
  return JSON.parse(result.options?.body as string);
}

describe("MergeWorkerBuildFieldsHook", () => {
  it("mirrors the flat fields into backend_spec on create", () => {
    const result = hook.beforeCreateRequest(
      hookCtx(CREATE_OP_ID),
      input({
        name: "svc",
        spec: { repository_url: "https://github.com/org/repo", ...FLAT },
      }),
    );

    const spec = bodyOf(result).spec;
    expect(spec.backend_spec).toEqual({ type: "mistral_cloud", ...FLAT });
    expect(spec.build_directory).toBe("services/api");
  });

  it("mirrors the flat fields into backend_spec on patch", () => {
    const result = hook.beforeCreateRequest(
      hookCtx(UPDATE_OP_ID),
      input({ spec: { dockerfile_path: "D" } }),
    );

    expect(bodyOf(result).spec.backend_spec).toEqual({
      type: "mistral_cloud",
      dockerfile_path: "D",
    });
  });

  it("leaves a nested-only request alone", () => {
    const original = input({
      name: "svc",
      spec: { backend_spec: { type: "koyeb", ...FLAT } },
    });

    expect(hook.beforeCreateRequest(hookCtx(CREATE_OP_ID), original)).toBe(
      original,
    );
  });

  it("leaves a request alone when both shapes agree", () => {
    const original = input({
      name: "svc",
      spec: { ...FLAT, backend_spec: { type: "mistral_cloud", ...FLAT } },
    });

    const result = hook.beforeCreateRequest(hookCtx(CREATE_OP_ID), original);

    expect(result.options?.body).toBe(original.options.body);
  });

  it("refuses a request whose two shapes disagree", () => {
    expect(() =>
      hook.beforeCreateRequest(
        hookCtx(CREATE_OP_ID),
        input({
          name: "svc",
          spec: {
            dockerfile_path: "a",
            backend_spec: { type: "mistral_cloud", dockerfile_path: "b" },
          },
        }),
      )
    ).toThrow(/dockerfile_path/);
  });

  it("leaves the Kubernetes arm for the server to answer", () => {
    const original = input({
      name: "svc",
      spec: { ...FLAT, backend_spec: { type: "kubernetes" } },
    });

    expect(hook.beforeCreateRequest(hookCtx(CREATE_OP_ID), original)).toBe(
      original,
    );
  });

  it("ignores operations without a worker spec", () => {
    const original = input({ spec: FLAT });

    expect(hook.beforeCreateRequest(hookCtx(OTHER_OP_ID), original)).toBe(
      original,
    );
  });

  it("ignores a patch without a spec object", () => {
    const original = input({ resources: { replicas: 2 } });

    expect(hook.beforeCreateRequest(hookCtx(UPDATE_OP_ID), original)).toBe(
      original,
    );
  });
});
