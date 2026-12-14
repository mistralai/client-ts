# GetBudgetResponse

## Example Usage

```typescript
import { GetBudgetResponse } from "@mistralai/mistralai/models/components";

let value: GetBudgetResponse = {
  vibeBudget: {
    usagePercentage: 42.5,
    initialBudget: 300,
    currency: "EUR",
    resetAt: new Date("2026-08-01T00:00:00Z"),
    windows: [
      {
        name: "week",
        countsFor: "user",
        amount: 2578.08,
        used: 851.64,
        usagePercentage: 40,
        resetsAt: new Date("2026-12-14T09:00:00Z"),
      },
    ],
  },
  apiBudget: {
    usagePercentage: 42.5,
    initialBudget: 300,
    currency: "EUR",
    resetAt: new Date("2026-08-01T00:00:00Z"),
    windows: [
      {
        name: "week",
        countsFor: "user",
        amount: 2578.08,
        used: 851.64,
        usagePercentage: 40,
        resetsAt: new Date("2026-12-14T09:00:00Z"),
      },
    ],
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `vibeBudget`                                                       | [components.BudgetDetail](../../models/components/budgetdetail.md) | :heavy_check_mark:                                                 | N/A                                                                |
| `apiBudget`                                                        | [components.BudgetDetail](../../models/components/budgetdetail.md) | :heavy_check_mark:                                                 | N/A                                                                |