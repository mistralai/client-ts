# ComparisonGoalRule

One condition of an evaluator's goal, as configured: ``statistic`` ``operator`` ``value`` (or min and max).

## Example Usage

```typescript
import { ComparisonGoalRule } from "@mistralai/mistralai/models/components";

let value: ComparisonGoalRule = {
  statistic: "<value>",
  operator: "lte",
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `statistic`                                                                            | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `operator`                                                                             | [components.ComparisonGoalOperator](../../models/components/comparisongoaloperator.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `value`                                                                                | *number*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `min`                                                                                  | *number*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `max`                                                                                  | *number*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `minCoverage`                                                                          | *number*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |