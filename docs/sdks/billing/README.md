# Beta.Billing

## Overview

### Available Operations

* [getSubscription](#getsubscription) - Get Subscription
* [getBudget](#getbudget) - Get Budget
* [getMySpendingLimits](#getmyspendinglimits) - Get My Spending Limits

## getSubscription

Return the organization's plan and whether pay-as-you-go is enabled.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="billing_api_public_get_subscription" method="get" path="/v1/billing/subscription" -->
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral();

async function run() {
  const result = await mistral.beta.billing.getSubscription({
    dashboardContextAuth: process.env["MISTRAL_DASHBOARD_CONTEXT_AUTH"] ?? "",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { MistralCore } from "@mistralai/mistralai/core.js";
import { betaBillingGetSubscription } from "@mistralai/mistralai/funcs/betaBillingGetSubscription.js";

// Use `MistralCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const mistral = new MistralCore();

async function run() {
  const res = await betaBillingGetSubscription(mistral, {
    dashboardContextAuth: process.env["MISTRAL_DASHBOARD_CONTEXT_AUTH"] ?? "",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("betaBillingGetSubscription failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `security`                                                                                                                                                                     | [operations.BillingApiPublicGetSubscriptionSecurity](../../models/operations/billingapipublicgetsubscriptionsecurity.md)                                                       | :heavy_check_mark:                                                                                                                                                             | The security requirements to use for the request.                                                                                                                              |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.GetSubscriptionResponse](../../models/components/getsubscriptionresponse.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| errors.SDKError | 4XX, 5XX        | \*/\*           |

## getBudget

Return the API and Vibe budgets for the current billing period.

With the `see_org_inference_usage` permission, the organization's budgets. Without it, the user's own on a plan
with seats, once each member's month applies: each budget is their own month while they hold a seat, as on a plan
without seats. A user with no seat, or none to show yet, gets a 403.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="billing_api_public_get_budget" method="get" path="/v1/billing/budget" -->
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral();

async function run() {
  const result = await mistral.beta.billing.getBudget({
    dashboardContextAuth: process.env["MISTRAL_DASHBOARD_CONTEXT_AUTH"] ?? "",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { MistralCore } from "@mistralai/mistralai/core.js";
import { betaBillingGetBudget } from "@mistralai/mistralai/funcs/betaBillingGetBudget.js";

// Use `MistralCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const mistral = new MistralCore();

async function run() {
  const res = await betaBillingGetBudget(mistral, {
    dashboardContextAuth: process.env["MISTRAL_DASHBOARD_CONTEXT_AUTH"] ?? "",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("betaBillingGetBudget failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `security`                                                                                                                                                                     | [operations.BillingApiPublicGetBudgetSecurity](../../models/operations/billingapipublicgetbudgetsecurity.md)                                                                   | :heavy_check_mark:                                                                                                                                                             | The security requirements to use for the request.                                                                                                                              |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.GetBudgetResponse](../../models/components/getbudgetresponse.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| errors.SDKError | 4XX, 5XX        | \*/\*           |

## getMySpendingLimits

Return the spending limits that apply to the caller, with what was spent toward each.

With an API key: the key's limits and its owner's. Not the organization's, workspaces' or user groups' shared
limits, though `blocked` says when one of them refuses requests.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="billing_api_public_get_my_spending_limits" method="get" path="/v1/billing/spending-limits/me" -->
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral();

async function run() {
  const result = await mistral.beta.billing.getMySpendingLimits({
    dashboardContextAuth: process.env["MISTRAL_DASHBOARD_CONTEXT_AUTH"] ?? "",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { MistralCore } from "@mistralai/mistralai/core.js";
import { betaBillingGetMySpendingLimits } from "@mistralai/mistralai/funcs/betaBillingGetMySpendingLimits.js";

// Use `MistralCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const mistral = new MistralCore();

async function run() {
  const res = await betaBillingGetMySpendingLimits(mistral, {
    dashboardContextAuth: process.env["MISTRAL_DASHBOARD_CONTEXT_AUTH"] ?? "",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("betaBillingGetMySpendingLimits failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `security`                                                                                                                                                                     | [operations.BillingApiPublicGetMySpendingLimitsSecurity](../../models/operations/billingapipublicgetmyspendinglimitssecurity.md)                                               | :heavy_check_mark:                                                                                                                                                             | The security requirements to use for the request.                                                                                                                              |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.GetMySpendingLimitsResponse](../../models/components/getmyspendinglimitsresponse.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| errors.SDKError | 4XX, 5XX        | \*/\*           |