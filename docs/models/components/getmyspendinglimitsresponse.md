# GetMySpendingLimitsResponse

## Example Usage

```typescript
import { GetMySpendingLimitsResponse } from "@mistralai/mistralai/models/components";

let value: GetMySpendingLimitsResponse = {
  user: {
    exempt: false,
    limits: [
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        source: "override",
        product: "agents",
        period: "week",
        periodCount: 1,
        anchor: "calendar",
        amount: 100,
        currency: "EUR",
        used: 42.17,
        resetsAt: new Date("2026-12-01T00:00:00Z"),
        reached: false,
        userGroupId: "<id>",
        locked: false,
        products: [
          "api",
          "vibe_and_studio",
        ],
      },
    ],
  },
  apiKeys: [
    {
      apiKeyId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      limits: [],
    },
  ],
  blocked: {
    api: {
      reason: "spend_limit_user",
      message: "User spending limit of 40 EUR reached.",
      limit: {
        product: "all",
        period: "month",
        amount: 100,
        currency: "EUR",
        resetsAt: new Date("2026-12-01T00:00:00Z"),
        locked: false,
      },
    },
    vibe: {
      reason: "spend_limit_user",
      message: "User spending limit of 40 EUR reached.",
      limit: {
        product: "all",
        period: "month",
        amount: 100,
        currency: "EUR",
        resetsAt: new Date("2026-12-01T00:00:00Z"),
        locked: false,
      },
    },
  },
};
```

## Fields

| Field                                                                                                     | Type                                                                                                      | Required                                                                                                  | Description                                                                                               |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `user`                                                                                                    | [components.MyUserSpendingLimits](../../models/components/myuserspendinglimits.md)                        | :heavy_check_mark:                                                                                        | The user's limits: the caller's, or the API key's owner's. `null` for a service account's key.            |
| `apiKeys`                                                                                                 | [components.MyApiKeySpendingLimits](../../models/components/myapikeyspendinglimits.md)[]                  | :heavy_check_mark:                                                                                        | The limits of the caller's API keys, or of the key the request is made with: only the keys that have one. |
| `blocked`                                                                                                 | [components.SpendingBlocksByProduct](../../models/components/spendingblocksbyproduct.md)                  | :heavy_check_mark:                                                                                        | N/A                                                                                                       |