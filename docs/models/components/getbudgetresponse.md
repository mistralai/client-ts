# GetBudgetResponse

## Example Usage

```typescript
import { GetBudgetResponse } from "@mistralai/mistralai/models/components";

let value: GetBudgetResponse = {
  vibeBudget: {
    usagePercentage: 42.5,
    initialBudget: 300,
    included: true,
    currency: "EUR",
    resetAt: new Date("2026-08-01T00:00:00Z"),
    windows: [
      {
        name: "week",
        countsFor: "user",
        amount: 300,
        used: 120,
        usagePercentage: 40,
        included: true,
        resetsAt: new Date("2026-12-14T09:00:00Z"),
      },
    ],
  },
  apiBudget: {
    usagePercentage: 42.5,
    initialBudget: 300,
    included: true,
    currency: "EUR",
    resetAt: new Date("2026-08-01T00:00:00Z"),
    windows: [
      {
        name: "week",
        countsFor: "user",
        amount: 300,
        used: 120,
        usagePercentage: 40,
        included: true,
        resetsAt: new Date("2026-12-14T09:00:00Z"),
      },
    ],
  },
};
```

## Fields

| Field                                                                                                                                                                                     | Type                                                                                                                                                                                      | Required                                                                                                                                                                                  | Description                                                                                                                                                                               | Example                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vibeBudget`                                                                                                                                                                              | [components.BudgetDetail](../../models/components/budgetdetail.md)                                                                                                                        | :heavy_check_mark:                                                                                                                                                                        | N/A                                                                                                                                                                                       |                                                                                                                                                                                           |
| `apiBudget`                                                                                                                                                                               | [components.BudgetDetail](../../models/components/budgetdetail.md)                                                                                                                        | :heavy_check_mark:                                                                                                                                                                        | N/A                                                                                                                                                                                       |                                                                                                                                                                                           |
| `merged`                                                                                                                                                                                  | *boolean*                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                        | Whether API and Vibe usage draw one budget in this billing period. When true, the API and Vibe fields both report that one budget, windows included: show it once, and don't add the two. | false                                                                                                                                                                                     |