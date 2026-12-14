# Beta.ApiKeys

## Overview

### Available Operations

* [selfRevoke](#selfrevoke) - Permanently revoke the API key making this request

## selfRevoke

Permanently revoke the API key that authenticates this request.

Send the key in the `x-api-key` header or as a bearer token. There is no request body and no
key id to pass, so anyone holding a key, for example one that leaked, can revoke it without
signing in. Only that key is revoked.

Revocation is irreversible: create a new key to replace it. The key may keep working for a
short moment after the call returns, and client secrets already created with it keep working
until they expire.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="revoke_self_v1_api_keys_self_revoke_post" method="post" path="/v1/api-keys/self-revoke" -->
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  await mistral.beta.apiKeys.selfRevoke();


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { MistralCore } from "@mistralai/mistralai/core.js";
import { betaApiKeysSelfRevoke } from "@mistralai/mistralai/funcs/betaApiKeysSelfRevoke.js";

// Use `MistralCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const mistral = new MistralCore({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const res = await betaApiKeysSelfRevoke(mistral);
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("betaApiKeysSelfRevoke failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<void\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| errors.SDKError | 4XX, 5XX        | \*/\*           |