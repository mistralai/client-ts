# Ocr

(_ocr_)

## Overview

OCR API.

### Available Operations

- [process](#process) - OCR

## process

OCR

### Example Usage

```typescript
import { MistralAzure } from "@mistralai/mistralai-azure";

const mistralAzure = new MistralAzure({
  apiKey: process.env["AZURE_API_KEY"],
  endpoint: process.env["AZURE_ENDPOINT"],
});

async function run() {
  const result = await mistralAzure.ocr.process({
    model: "mistral-document-ai-2505",
    document: {
      type: "document_url",
      documentUrl: "https://arxiv.org/pdf/2201.04234",
    },
  });

  // Handle the result
  console.log(result.pages[0]?.markdown);
}

run();
```

### Parameters

| Parameter              | Type                                                                                    | Required           | Description                                                                                                                                                                    |
| ---------------------- | --------------------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`              | [components.OCRRequest](../../models/components/ocrrequest.md)                          | :heavy_check_mark: | The request object to use for the request.                                                                                                                                     |
| `options`              | RequestOptions                                                                          | :heavy_minus_sign: | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions` | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options) | :heavy_minus_sign: | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`      | [RetryConfig](../../lib/utils/retryconfig.md)                                           | :heavy_minus_sign: | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.OCRResponse](../../models/components/ocrresponse.md)\>**

### Errors

| Error Object               | Status Code | Content Type     |
| -------------------------- | ----------- | ---------------- |
| errors.HTTPValidationError | 422         | application/json |
| errors.SDKError            | 4xx-5xx     | _/_              |
