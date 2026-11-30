import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { registerTracerProvider } from "../../../src/extra/observability/index.js";
import {
  configureTelemetry,
  flushTelemetry,
  MISTRAL_OTLP_TRACES_ENDPOINT_ENV,
  MISTRAL_SDK_TELEMETRY_ENV,
  TelemetryConfigurationError,
} from "../../../src/extra/observability/telemetry.js";
import { ServiceAccountTokenError } from "../../../src/hooks/service_account_auth.js";
import { HTTPClient, Mistral } from "../../../src/index.js";
import { resetEnv } from "../../../src/lib/env.js";

type ExporterHeaders = Record<string, string> | (() => Promise<Record<string, string>>);

const exporters = vi.hoisted(
  () => [] as Array<{ config: { url: string; headers: ExporterHeaders }; exported: string[] }>,
);

vi.mock("@opentelemetry/exporter-trace-otlp-http", () => ({
  OTLPTraceExporter: class {
    exported: string[] = [];
    constructor(public config: { url: string; headers: ExporterHeaders }) {
      exporters.push(this);
    }
    export(spans: Array<{ name: string }>, callback: (result: { code: number }) => void) {
      this.exported.push(...spans.map((span) => span.name));
      callback({ code: 0 });
    }
    async shutdown() {}
    async forceFlush() {}
  },
}));

const MANAGED_ENV = [
  "MISTRAL_API_KEY",
  "MISTRAL_SA_TOKEN_PATH",
  MISTRAL_SDK_TELEMETRY_ENV,
  MISTRAL_OTLP_TRACES_ENDPOINT_ENV,
];

let tokenDir: string;
let tokenPath: string;
let savedEnv: Record<string, string | undefined>;

beforeEach(() => {
  savedEnv = Object.fromEntries(MANAGED_ENV.map((name) => [name, process.env[name]]));
  for (const name of MANAGED_ENV) {
    delete process.env[name];
  }
  tokenDir = mkdtempSync(join(tmpdir(), "mistral-telemetry-sa-"));
  tokenPath = join(tokenDir, "token");
  writeFileSync(tokenPath, "sa-token-v1\n");
  exporters.length = 0;
  // The SDK memoises env(); without this, one test's variables leak into the next.
  resetEnv();
});

afterEach(() => {
  for (const [name, value] of Object.entries(savedEnv)) {
    if (value === undefined) {
      delete process.env[name];
    } else {
      process.env[name] = value;
    }
  }
  rmSync(tokenDir, { recursive: true, force: true });
  registerTracerProvider(undefined);
  resetEnv();
  vi.restoreAllMocks();
});

function setEnv(values: Record<string, string>): void {
  Object.assign(process.env, values);
  resetEnv();
}

function createClient(apiKey?: string): { client: Mistral; sent: Array<string | null> } {
  const sent: Array<string | null> = [];
  const client = new Mistral({
    ...(apiKey === undefined ? {} : { apiKey }),
    serverURL: "https://api.mistral.ai",
    httpClient: new HTTPClient({
      async fetcher(input) {
        sent.push((input as Request).headers.get("Authorization"));
        return Response.json({ object: "list", data: [] });
      },
    }),
  });
  return { client, sent };
}

async function exporterAuthorization(headers: ExporterHeaders): Promise<string | undefined> {
  const resolved = typeof headers === "function" ? await headers() : headers;
  return resolved["Authorization"];
}

describe("telemetry with a service-account token", () => {
  test("a service-account client exports its spans with the token", async () => {
    setEnv({ MISTRAL_SA_TOKEN_PATH: tokenPath, [MISTRAL_SDK_TELEMETRY_ENV]: "dedicated" });
    const { client, sent } = createClient();

    await client.models.list();
    await flushTelemetry(client);

    expect(sent).toEqual(["Bearer sa-token-v1"]);
    expect(exporters).toHaveLength(1);
    expect(exporters[0]!.exported).toEqual(["list_models_v1_models_get"]);
    expect(await exporterAuthorization(exporters[0]!.config.headers)).toBe("Bearer sa-token-v1");
  });

  test.each([
    ["an explicit apiKey wins", "explicit-key", true, "Bearer explicit-key"],
    ["the service-account token beats MISTRAL_API_KEY", undefined, true, "Bearer sa-token-v1"],
    ["MISTRAL_API_KEY is used without a service-account token", undefined, false, "Bearer env-key"],
  ])("exporter credential follows API calls: %s", async (_name, apiKey, useToken, expected) => {
    setEnv({ MISTRAL_API_KEY: "env-key", [MISTRAL_SDK_TELEMETRY_ENV]: "dedicated" });
    if (useToken) {
      setEnv({ MISTRAL_SA_TOKEN_PATH: tokenPath });
    }
    const { client, sent } = createClient(apiKey);

    await client.models.list();

    expect(sent).toEqual([expected]);
    expect(exporters).toHaveLength(1);
    expect(await exporterAuthorization(exporters[0]!.config.headers)).toBe(expected);
  });

  test("each export reads the rotated token", async () => {
    setEnv({ MISTRAL_SA_TOKEN_PATH: tokenPath, [MISTRAL_SDK_TELEMETRY_ENV]: "dedicated" });
    const { client } = createClient();
    await client.models.list();
    const headers = exporters[0]!.config.headers;

    expect(await exporterAuthorization(headers)).toBe("Bearer sa-token-v1");
    writeFileSync(tokenPath, "sa-token-v2\n");
    expect(await exporterAuthorization(headers)).toBe("Bearer sa-token-v2");
  });

  test("an unreadable token fails the export, not the API call", async () => {
    setEnv({ MISTRAL_SA_TOKEN_PATH: tokenPath, [MISTRAL_SDK_TELEMETRY_ENV]: "dedicated" });
    const { client } = createClient();
    await client.models.list();
    rmSync(tokenPath);

    await expect(exporterAuthorization(exporters[0]!.config.headers)).rejects.toThrow(
      ServiceAccountTokenError,
    );
  });
});

describe("telemetry setup never fails API calls", () => {
  test.each([
    ["no credential", { [MISTRAL_SDK_TELEMETRY_ENV]: "dedicated" }],
    ["invalid setting", { [MISTRAL_SDK_TELEMETRY_ENV]: "maybe", MISTRAL_API_KEY: "env-key" }],
  ])("%s: warns once and keeps calling the API", async (_name, env) => {
    setEnv(env);
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const { client, sent } = createClient();

    await client.models.list();
    await client.models.list();

    expect(sent).toHaveLength(2);
    expect(exporters).toHaveLength(0);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]![0]).toContain("telemetry is disabled for this client");
  });

  test("concurrent first requests warn once", async () => {
    setEnv({ [MISTRAL_SDK_TELEMETRY_ENV]: "dedicated" });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const { client, sent } = createClient();

    await Promise.all([client.models.list(), client.models.list(), client.models.list()]);

    expect(sent).toHaveLength(3);
    expect(warn).toHaveBeenCalledTimes(1);
  });

  test("an explicit configureTelemetry call still throws", async () => {
    const { client } = createClient();

    await expect(configureTelemetry(client)).rejects.toThrow(TelemetryConfigurationError);
  });
});
