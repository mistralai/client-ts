# ComparisonGoal

## Example Usage

```typescript
import { ComparisonGoal } from "@mistralai/mistralai/models/components";

let value: ComparisonGoal = {
  baseline: {
    met: true,
    rules: [],
  },
  candidate: null,
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `scope`                                                                        | *"whole_run"*                                                                  | :heavy_minus_sign:                                                             | N/A                                                                            |
| `baseline`                                                                     | [components.ComparisonGoalSide](../../models/components/comparisongoalside.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `candidate`                                                                    | [components.ComparisonGoalSide](../../models/components/comparisongoalside.md) | :heavy_check_mark:                                                             | N/A                                                                            |