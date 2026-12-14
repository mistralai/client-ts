# SpendingBlocksByProduct

## Example Usage

```typescript
import { SpendingBlocksByProduct } from "@mistralai/mistralai/models/components";

let value: SpendingBlocksByProduct = {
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
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `api`                                                                                                                                          | [components.SpendingBlock](../../models/components/spendingblock.md)                                                                           | :heavy_check_mark:                                                                                                                             | Why API requests are refused now. `null` when they aren't.                                                                                     |
| `vibe`                                                                                                                                         | [components.SpendingBlock](../../models/components/spendingblock.md)                                                                           | :heavy_check_mark:                                                                                                                             | Why requests from Vibe, made with a Vibe API key, are refused now: a limit on all of Vibe or on Vibe Code holds them. `null` when they aren't. |