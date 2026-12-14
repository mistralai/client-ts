import { afterEach, describe, expect, it, vi } from "vitest";

// The Azure and GCP packages' CustomUserAgentHook is hand-written. It used to
// read the version from the user-agent header lib/sdks.ts sets, which is
// absent in browsers and web workers (every request threw) and is the
// caller's own string when they pass `userAgent` (the version became
// "undefined").

type Pkg = {
  name: string;
  prefix: string;
  load: () => Promise<{
    client: (opts: { userAgent?: string; fetcher: typeof fetch }) => {
      chat: { complete: (req: unknown) => Promise<unknown> };
    };
    version: string;
  }>;
};

const packages: Pkg[] = [
  {
    name: "azure",
    prefix: "mistral-azure-client-typescript",
    load: async () => {
      const { MistralAzure } = await import(
        "../../packages/mistralai-azure/src/index.js"
      );
      const { HTTPClient } = await import(
        "../../packages/mistralai-azure/src/lib/http.js"
      );
      const { SDK_METADATA } = await import(
        "../../packages/mistralai-azure/src/lib/config.js"
      );
      return {
        version: SDK_METADATA.sdkVersion,
        client: ({ userAgent, fetcher }) =>
          new MistralAzure({
            apiKey: "test-key",
            endpoint: "https://example.services.ai.azure.com",
            userAgent,
            httpClient: new HTTPClient({ fetcher }),
          }),
      };
    },
  },
  {
    name: "gcp",
    prefix: "mistral-gcp-client-typescript",
    load: async () => {
      const { MistralGCP } = await import(
        "../../packages/mistralai-gcp/src/index.js"
      );
      const { HTTPClient } = await import(
        "../../packages/mistralai-gcp/src/lib/http.js"
      );
      const { SDK_METADATA } = await import(
        "../../packages/mistralai-gcp/src/lib/config.js"
      );
      return {
        version: SDK_METADATA.sdkVersion,
        client: ({ userAgent, fetcher }) =>
          new MistralGCP({
            apiKey: async () => "test-key",
            projectId: "p",
            userAgent,
            httpClient: new HTTPClient({ fetcher }),
          }),
      };
    },
  },
];

const chatResponse = {
  id: "1",
  object: "chat.completion",
  model: "m",
  created: 0,
  usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  choices: [
    {
      index: 0,
      finish_reason: "stop",
      message: { role: "assistant", content: "hi" },
    },
  ],
};

async function sentHeaders(
  pkg: Pkg,
  userAgent?: string,
): Promise<Headers> {
  const { client } = await pkg.load();
  const requests: Request[] = [];
  const fetcher = async (input: RequestInfo | URL, init?: RequestInit) => {
    requests.push(new Request(input, init));
    return Response.json(chatResponse);
  };
  await client({ userAgent, fetcher }).chat.complete({
    model: "mistral-small-2503",
    messages: [{ role: "user", content: "hi" }],
  });
  expect(requests).toHaveLength(1);
  return requests[0]!.headers;
}

describe.each(packages)("$name user-agent hook", (pkg) => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it("sends <prefix>/<sdk version> in Node", async () => {
    const { version } = await pkg.load();
    const headers = await sentHeaders(pkg);
    expect(headers.get("user-agent")).toBe(`${pkg.prefix}/${version}`);
  });

  it("keeps the SDK version when the caller sets userAgent", async () => {
    const { version } = await pkg.load();
    const headers = await sentHeaders(pkg, "my-app/1.0");
    expect(headers.get("user-agent")).toBe(`${pkg.prefix}/${version}`);
  });

  it("sends the request in a web worker, with no user-agent added", async () => {
    // lib/sdks.ts decides it is browser-like at import time.
    vi.resetModules();
    vi.stubGlobal("importScripts", () => {});
    const headers = await sentHeaders(pkg);
    expect(headers.get("user-agent")).toBeNull();
  });
});
