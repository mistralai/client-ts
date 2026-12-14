import { describe, expect, it } from "vitest";
import { MistralAzure } from "../../packages/mistralai-azure/src/index.js";
import { HTTPClient } from "../../packages/mistralai-azure/src/lib/http.js";

// MistralAzure's class is hand-written (the package's .genignore keeps
// src/sdk/sdk.ts), so each generated sub-SDK has to be wired in by hand.
// These tests catch one that was generated but never exposed.

function clientRecording(
  requests: Request[],
  body: unknown,
  endpoint = "https://example.services.ai.azure.com/",
): MistralAzure {
  const httpClient = new HTTPClient({
    fetcher: async (input, init) => {
      requests.push(new Request(input, init));
      return new Response(JSON.stringify(body), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    },
  });
  return new MistralAzure({
    apiKey: "test-key",
    endpoint,
    httpClient,
  });
}

describe("MistralAzure", () => {
  // Azure serves OCR at <endpoint>/providers/mistral/azure/ocr, with no v1/
  // segment (a hand-written call to <endpoint>/v1/ocr 404s); the Python Azure
  // client posts there too.
  it.each([
    "https://example.services.ai.azure.com/",
    "https://example.services.ai.azure.com",
  ])("exposes ocr.process, posting to the Azure OCR route (%s)", async (endpoint) => {
    const requests: Request[] = [];
    const client = clientRecording(requests, {
      pages: [
        {
          index: 0,
          markdown: "# Hello",
          images: [],
          dimensions: { dpi: 72, height: 100, width: 100 },
        },
      ],
      model: "mistral-document-ai-2505",
      usage_info: { pages_processed: 1 },
    }, endpoint);

    const result = await client.ocr.process({
      model: "mistral-document-ai-2505",
      document: {
        type: "document_url",
        documentUrl: "https://example.com/doc.pdf",
      },
    });

    expect(result.pages[0]?.markdown).toBe("# Hello");
    expect(requests).toHaveLength(1);
    const request = requests[0]!;
    expect(request.method).toBe("POST");
    expect(request.url).toBe(
      "https://example.services.ai.azure.com/providers/mistral/azure/ocr",
    );
    expect(await request.json()).toMatchObject({
      model: "mistral-document-ai-2505",
      document: {
        type: "document_url",
        document_url: "https://example.com/doc.pdf",
      },
    });
  });

  it("keeps chat under the v1/ base it always had", async () => {
    const requests: Request[] = [];
    const client = clientRecording(requests, {
      id: "x",
      object: "chat.completion",
      model: "azureai",
      created: 0,
      choices: [],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    });
    await client.chat.complete({
      model: "azureai",
      messages: [{ role: "user", content: "hi" }],
    });
    expect(requests[0]!.url).toBe(
      "https://example.services.ai.azure.com/v1/models/chat/completions",
    );
  });
});
