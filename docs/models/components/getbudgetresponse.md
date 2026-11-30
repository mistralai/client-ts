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
  },
  apiBudget: {
    usagePercentage: 42.5,
    initialBudget: 300,
    currency: "EUR",
    resetAt: new Date("2026-08-01T00:00:00Z"),
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `vibeBudget`                                                       | [components.BudgetDetail](../../models/components/budgetdetail.md) | :heavy_check_mark:                                                 | N/A                                                                |
| `apiBudget`                                                        | [components.BudgetDetail](../../models/components/budgetdetail.md) | :heavy_check_mark:                                                 | N/A                                                                |