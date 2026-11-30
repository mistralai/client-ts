import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import {
  JSONRPCMessageSchema,
  LATEST_PROTOCOL_VERSION,
} from "@modelcontextprotocol/sdk/types.js";
import { http as mswHttp, HttpResponse } from "msw";
import { setupServer } from "msw/node";

import {
  ConnectorsGatewayError,
} from "../../src/extra/connectors.js";
import { HTTPClient, Mistral } from "../../src/index.js";
import { MistralError } from "../../src/models/errors/mistralerror.js";

// Contract source: connectors-gateway/connectors_gateway/helpers/proxy_status.py,
// proxy_status_headers(). Connector upstream values are stripped by
// connectors-gateway/connectors_gateway/helpers/http_headers.py.
const CONNECTORS_GATEWAY_ERROR_HEADER =
  "connectors-gateway; error=http_request_error; status-code=400; "
  + 'details="connector_protocol_mismatch"';

type RequestHandler = (request: Request) => Response | Promise<Response>;

function mockFetch(handler: RequestHandler) {
  const fetcher = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    return handler(request);
  });
  vi.stubGlobal("fetch", fetcher);
  return fetcher;
}

function jsonResponse(payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    headers: { "content-type": "application/json" },
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("HTTP connector client", () => {
  it("targets the gateway and refreshes SDK authentication", async () => {
    const requests: Request[] = [];
    let apiKey = "first-key";
    const timeoutSpy = vi.spyOn(AbortSignal, "timeout");
    mockFetch((request) => {
      requests.push(request.clone());
      return jsonResponse({ ok: true });
    });
    const mistral = new Mistral({
      apiKey: async () => apiKey,
      serverURL: "https://api.example.test/root/",
      timeoutMs: 1_234,
      userAgent: "test-sdk/1.0",
    });
    const http = mistral.beta.connectors.httpClient("my/connector", "work");

    await http("/items?limit=10", {
      method: "POST",
      body: JSON.stringify({ value: 1 }),
    });
    apiKey = "second-key";
    await http("next");

    expect(requests).toHaveLength(2);
    expect(requests[0]?.url).toBe(
      "https://api.example.test/root/v1/connectors-gateway/my%2Fconnector/http/items?limit=10",
    );
    expect(requests[0]?.headers.get("authorization")).toBe("Bearer first-key");
    expect(requests[1]?.headers.get("authorization")).toBe("Bearer second-key");
    expect(requests[0]?.headers.get("x-credentials-name")).toBe("work");
    expect(requests[0]?.headers.get("user-agent")).toBe("test-sdk/1.0");
    expect(requests[0]?.redirect).toBe("manual");
    expect(timeoutSpy).toHaveBeenCalledWith(1_234);
  });

  it("preserves an explicit authorization header", async () => {
    let request: Request | undefined;
    mockFetch((received) => {
      request = received;
      return new Response();
    });
    const mistral = new Mistral({
      apiKey: "sdk-key",
    });

    const http = mistral.beta.connectors.httpClient("github");
    await http("repos", {
      headers: { authorization: "Bearer explicit-key" },
    });

    expect(request?.headers.get("authorization")).toBe("Bearer explicit-key");
  });

  it.each([
    "https://attacker.example/path",
    "../outside",
    "%2e%2e/outside",
    "items/../models",
    "items/%2e%2e/models",
    "..%2Fmodels",
    "items%2F..%2F..%2Fmodels",
    "%2e%2e%2fmodels",
  ])("rejects requests outside the connector route: %s", async (path) => {
    const fetcher = mockFetch(() => new Response());
    const mistral = new Mistral({
      apiKey: "secret-key",
    });
    const http = mistral.beta.connectors.httpClient("github");

    await expect(http(path)).rejects.toThrow(
      "HTTP connector client requests must target the configured connector",
    );
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("reuses the parent SDK HTTP client", async () => {
    const connectorFetcher = mockFetch(() => new Response());
    const parentFetcher = vi.fn(async () => new Response());
    const mistral = new Mistral({
      apiKey: "secret-key",
      httpClient: new HTTPClient({ fetcher: parentFetcher }),
    });
    const http = mistral.beta.connectors.httpClient("github");

    await http("repos");

    expect(connectorFetcher).not.toHaveBeenCalled();
    expect(parentFetcher).toHaveBeenCalledOnce();
  });

  it("raises ConnectorsGatewayError for gateway-authored failures", async () => {
    mockFetch(() =>
      new Response(JSON.stringify({ detail: "The connector does not support HTTP" }), {
        status: 400,
        headers: { "proxy-status": CONNECTORS_GATEWAY_ERROR_HEADER },
      })
    );
    const mistral = new Mistral();
    const http = mistral.beta.connectors.httpClient("mcp-only");

    const error = await http("test").then(
      () => new Error("Expected request to fail"),
      (cause: unknown) => cause,
    );

    expect(error).toBeInstanceOf(ConnectorsGatewayError);
    expect(error).toBeInstanceOf(MistralError);
    expect(error).toMatchObject({
      message:
        "Connectors Gateway request failed with status 400: connector_protocol_mismatch",
      proxyStatus: CONNECTORS_GATEWAY_ERROR_HEADER,
      proxyError: "http_request_error",
      proxyStatusCode: 400,
      details: "connector_protocol_mismatch",
    });
    const gatewayError = error as ConnectorsGatewayError;
    expect(gatewayError.body).toBe(
      JSON.stringify({ detail: "The connector does not support HTTP" }),
    );
    expect(gatewayError.rawResponse.status).toBe(400);
    await expect(gatewayError.rawResponse.json()).resolves.toEqual({
      detail: "The connector does not support HTTP",
    });
  });

  it.each([
    {
      name: "canonical",
      proxyStatus: CONNECTORS_GATEWAY_ERROR_HEADER,
      expected: {
        proxyError: "http_request_error",
        proxyStatusCode: 400,
        details: "connector_protocol_mismatch",
      },
    },
    {
      name: "reordered",
      proxyStatus:
        'connectors-gateway; details="rate_limit_reached"; error=http_request_denied',
      expected: {
        proxyError: "http_request_denied",
        proxyStatusCode: null,
        details: "rate_limit_reached",
      },
    },
    {
      name: "extra parameters",
      proxyStatus: 'connectors-gateway; error=destination_unavailable; next-hop="api.test"; '
        + 'details="upstream_unavailable"; received-status=503',
      expected: {
        proxyError: "destination_unavailable",
        proxyStatusCode: null,
        details: "upstream_unavailable",
      },
    },
    {
      name: "no details",
      proxyStatus: "connectors-gateway; error=proxy_internal_error",
      expected: {
        proxyError: "proxy_internal_error",
        proxyStatusCode: null,
        details: null,
      },
    },
    {
      name: "after other members",
      proxyStatus: 'cdn; error=dns_timeout, "edge proxy", '
        + 'connectors-gateway; error=connection_timeout; details="upstream_timeout"',
      expected: {
        proxyError: "connection_timeout",
        proxyStatusCode: null,
        details: "upstream_timeout",
      },
    },
    {
      name: "escaped string",
      proxyStatus: String.raw`connectors-gateway; error=http_request_error; details="a \"b\" \\ c"`,
      expected: {
        proxyError: "http_request_error",
        proxyStatusCode: null,
        details: String.raw`a "b" \ c`,
      },
    },
    {
      name: "other proxy",
      proxyStatus: 'upstream-proxy; error=connection_refused; details="origin"',
      expected: null,
    },
    {
      name: "lookalike inside string",
      proxyStatus: 'upstream; details="x, connectors-gateway; error=http_request_denied"',
      expected: null,
    },
    {
      name: "no error",
      proxyStatus: "connectors-gateway; received-status=200",
      expected: null,
    },
  ])("parses Proxy-Status: $name", async ({ proxyStatus, expected }) => {
    mockFetch(() =>
      new Response(null, {
        status: 502,
        headers: { "proxy-status": proxyStatus },
      })
    );
    const mistral = new Mistral();
    const http = mistral.beta.connectors.httpClient("github");

    const result = await http("test").then(
      (response) => response,
      (cause: unknown) => cause,
    );

    if (expected === null) {
      expect(result).toBeInstanceOf(Response);
      return;
    }
    expect(result).toBeInstanceOf(ConnectorsGatewayError);
    expect(result).toMatchObject(expected);
  });

  it("leaves unmarked upstream failures as responses", async () => {
    mockFetch(() =>
      new Response(null, {
        status: 502,
        headers: {
          "proxy-status":
            'upstream-proxy; error=connection_refused; details="origin"',
        },
      })
    );
    const mistral = new Mistral();
    const http = mistral.beta.connectors.httpClient("github");

    const response = await http("test");

    expect(response.status).toBe(502);
  });

  it("leaves redirects as responses", async () => {
    mockFetch(() =>
      new Response(null, {
        status: 302,
        headers: {
          location: "https://attacker.example/path",
          "proxy-status": CONNECTORS_GATEWAY_ERROR_HEADER,
        },
      })
    );
    const mistral = new Mistral();
    const http = mistral.beta.connectors.httpClient("github");

    const response = await http("test");

    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe(
      "https://attacker.example/path",
    );
  });
});

describe("configured connector HTTP client", () => {
  const testServer = setupServer();
  const gatewayURL = "https://api.mistral.ai/v1/connectors-gateway/github/http";

  beforeAll(() => testServer.listen({ onUnhandledRequest: "error" }));
  afterEach(() => testServer.resetHandlers());
  afterAll(() => testServer.close());

  it("sends through the configured client's authentication, hooks, and fetcher", async () => {
    const fetcher = vi.fn((input: RequestInfo | URL, init?: RequestInit) =>
      fetch(input, init)
    );
    const httpClient = new HTTPClient({ fetcher });
    const beforeRequest = vi.fn((request: Request) => {
      expect(request.headers.has("authorization")).toBe(false);
      request.headers.set("authorization", "Bearer configured-key");
    });
    const responseHook = vi.fn();
    httpClient.addHook("beforeRequest", beforeRequest);
    httpClient.addHook("response", responseHook);
    const apiKey = vi.fn(async () => "sdk-key");
    const timeoutSpy = vi.spyOn(AbortSignal, "timeout");
    const mistral = new Mistral({ apiKey, timeoutMs: 1_234, httpClient });
    testServer.use(mswHttp.post(gatewayURL + "/repos", async ({ request }) => {
      expect(request.headers.get("authorization")).toBe("Bearer configured-key");
      expect(request.headers.get("x-credentials-name")).toBe("work");
      expect(await request.text()).toBe("request body");
      return HttpResponse.text("response body");
    }));

    const http = mistral.beta.connectors.httpClient("github", "work");
    const response = await http("repos", { method: "POST", body: "request body" });

    expect(apiKey).not.toHaveBeenCalled();
    expect(beforeRequest).toHaveBeenCalledOnce();
    expect(fetcher).toHaveBeenCalledOnce();
    expect(fetcher.mock.calls[0]?.[0]).toBe(beforeRequest.mock.calls[0]?.[0]);
    expect(beforeRequest.mock.calls[0]?.[0].redirect).toBe("manual");
    expect(timeoutSpy).toHaveBeenCalledWith(1_234);
    expect(responseHook).toHaveBeenCalledWith(
      response,
      beforeRequest.mock.calls[0]?.[0],
    );
    expect(response.bodyUsed).toBe(false);
    expect(await response.text()).toBe("response body");
  });

  // connectors-gateway/connectors_gateway/api/v1/http_proxy.py:80,117 forwards
  // the decoded route path to call_upstream(), including encoded slashes.
  it.each([
    "../models",
    "..%2Fmodels",
    "items%2F..%2F..%2Fmodels",
    "%2e%2e%2fmodels",
    "items%2F.%2Fmodels",
    new URL(gatewayURL + "/..%2Fmodels"),
    new Request(gatewayURL + "/items%2F..%2F..%2Fmodels"),
    new Request("https://attacker.example/path"),
  ])("rejects invalid paths before configured client hooks run: %s", async (input) => {
    const beforeRequest = vi.fn();
    const httpClient = new HTTPClient().addHook("beforeRequest", beforeRequest);
    const http = new Mistral({ httpClient }).beta.connectors.httpClient("github");

    await expect(http(input)).rejects.toThrow("must target the configured connector");
    expect(beforeRequest).not.toHaveBeenCalled();
  });

  it("allows ordinary encoded slashes", async () => {
    testServer.use(mswHttp.get(
      gatewayURL + "/heads%2Fmain",
      () => new HttpResponse(),
    ));
    const http = new Mistral({ httpClient: new HTTPClient() }).beta.connectors.httpClient("github");

    expect((await http("heads%2Fmain")).status).toBe(200);
  });

  it("preserves gateway error handling with the configured client", async () => {
    testServer.use(mswHttp.get(gatewayURL + "/repos", () => new HttpResponse(null, {
      status: 400,
      headers: { "proxy-status": CONNECTORS_GATEWAY_ERROR_HEADER },
    })));
    const http = new Mistral({ httpClient: new HTTPClient() }).beta.connectors.httpClient("github");

    await expect(http("repos")).rejects.toBeInstanceOf(ConnectorsGatewayError);
  });

  it("uses the configured client for MCP initialization and tool requests", async () => {
    const requests: Request[] = [];
    const httpClient = new HTTPClient().addHook("beforeRequest", (request) => {
      expect(request.headers.has("authorization")).toBe(false);
      request.headers.set("authorization", "Bearer configured-key");
      requests.push(request);
    });
    const mcpURL = "https://api.mistral.ai/v1/connectors-gateway/github/mcp";
    testServer.use(
      mswHttp.post(mcpURL, async ({ request }) => {
        expect(request.headers.get("authorization")).toBe("Bearer configured-key");
        expect(request.headers.get("x-credentials-name")).toBe("work");
        const payload = JSONRPCMessageSchema.parse(await request.json());
        if (!("method" in payload)) {
          throw new Error("Expected an MCP request or notification");
        }
        if (!("id" in payload)) {
          return new HttpResponse(null, { status: 202 });
        }
        if (payload.method === "initialize") {
          return HttpResponse.json({
            jsonrpc: "2.0",
            id: payload.id,
            result: {
              protocolVersion: LATEST_PROTOCOL_VERSION,
              capabilities: { tools: {} },
              serverInfo: { name: "connector-gateway", version: "test" },
            },
          });
        }
        if (payload.method === "tools/list") {
          return HttpResponse.json({
            jsonrpc: "2.0",
            id: payload.id,
            result: { tools: [] },
          });
        }
        throw new Error("Unexpected MCP method: " + payload.method);
      }),
      mswHttp.get(mcpURL, () => new HttpResponse(null, { status: 405 })),
    );
    const mistral = new Mistral({ apiKey: "sdk-key", httpClient });

    const client = await mistral.beta.connectors.mcpClient(
      "github",
      "work",
    );
    try {
      expect((await client.listTools()).tools).toEqual([]);
      expect(requests.some((request) => request.method === "GET")).toBe(true);
    } finally {
      await client.close();
    }
  });
});

describe("MCP connector client", () => {
  it("returns the official client without timing out its listen stream", async () => {
    const requests: Request[] = [];
    const timeoutSpy = vi.spyOn(AbortSignal, "timeout");
    mockFetch(async (request) => {
      requests.push(request.clone());
      if (request.method === "GET") {
        return new Response(
          new ReadableStream({
            start(controller) {
              request.signal.addEventListener("abort", () => {
                controller.error(request.signal.reason);
              }, { once: true });
            },
          }),
          { headers: { "content-type": "text/event-stream" } },
        );
      }

      const payload = await request.json() as { id?: number; method: string };
      if (payload.method === "notifications/initialized") {
        return new Response(null, { status: 202 });
      }
      if (payload.method === "initialize") {
        return jsonResponse({
          jsonrpc: "2.0",
          id: payload.id,
          result: {
            protocolVersion: LATEST_PROTOCOL_VERSION,
            capabilities: { tools: {} },
            serverInfo: { name: "connector-gateway", version: "test" },
          },
        });
      }
      if (payload.method === "tools/list") {
        return jsonResponse({
          jsonrpc: "2.0",
          id: payload.id,
          result: { tools: [] },
        });
      }
      throw new Error(`Unexpected MCP method: ${payload.method}`);
    });
    const mistral = new Mistral({
      apiKey: "test-key",
      timeoutMs: 1_000,
    });

    const client = await mistral.beta.connectors.mcpClient(
      "my/connector",
      "work",
    );
    const result = await client.listTools();

    expect(Object.getPrototypeOf(client)).toBe(Client.prototype);
    expect(result.tools).toEqual([]);
    expect(requests[0]?.url).toBe(
      "https://api.mistral.ai/v1/connectors-gateway/my%2Fconnector/mcp",
    );
    expect(requests[0]?.headers.get("authorization")).toBe("Bearer test-key");
    expect(requests[0]?.headers.get("x-credentials-name")).toBe("work");
    expect(requests.some((request) => request.method === "GET")).toBe(true);
    const timedRequests = requests.filter((request) => request.method !== "GET");
    expect(timeoutSpy).toHaveBeenCalledTimes(timedRequests.length);
    await client.close();
  });

  it("raises ConnectorsGatewayError during initialization", async () => {
    mockFetch(() =>
      new Response(null, {
        status: 400,
        headers: { "proxy-status": CONNECTORS_GATEWAY_ERROR_HEADER },
      })
    );
    const mistral = new Mistral();

    const error = await mistral.beta.connectors.mcpClient("http-only").then(
      () => new Error("Expected request to fail"),
      (cause: unknown) => cause,
    );

    expect(error).toBeInstanceOf(MistralError);
    expect(error).toMatchObject({
      name: "ConnectorsGatewayError",
      proxyError: "http_request_error",
      proxyStatusCode: 400,
      details: "connector_protocol_mismatch",
    });
  });

  it("raises ConnectorsGatewayError for a tool call", async () => {
    mockFetch(async (request) => {
      const payload = await request.json() as { id?: number; method: string };
      if (payload.method === "notifications/initialized") {
        return new Response(null, { status: 202 });
      }
      if (payload.method === "initialize") {
        return jsonResponse({
          jsonrpc: "2.0",
          id: payload.id,
          result: {
            protocolVersion: LATEST_PROTOCOL_VERSION,
            capabilities: { tools: {} },
            serverInfo: { name: "connector-gateway", version: "test" },
          },
        });
      }
      if (payload.method === "tools/call") {
        return new Response(null, {
          status: 502,
          headers: {
            "proxy-status":
              'connectors-gateway; error=destination_unavailable; details="upstream_unavailable"',
          },
        });
      }
      throw new Error(`Unexpected MCP method: ${payload.method}`);
    });
    const mistral = new Mistral();
    const client = await mistral.beta.connectors.mcpClient("unavailable");

    const error = await client.callTool({ name: "search" }).then(
      () => new Error("Expected request to fail"),
      (cause: unknown) => cause,
    );

    expect(error).toBeInstanceOf(MistralError);
    expect(error).toMatchObject({
      name: "ConnectorsGatewayError",
      proxyError: "destination_unavailable",
      proxyStatusCode: null,
      details: "upstream_unavailable",
    });
    await client.close();
  });
});
