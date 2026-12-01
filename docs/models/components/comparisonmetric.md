# ComparisonMetric

## Example Usage

```typescript
import { ComparisonMetric } from "@mistralai/mistralai/models/components";

let value: ComparisonMetric = {
  id: {
    evaluator: "<value>",
    statistic: "<value>",
  },
  countsInGate: true,
  direction: "minimize",
  baseline: 8261.22,
  candidate: 9575.42,
  delta: 8426.67,
  verdict: "changed",
  evidence: {
    pairs: 793670,
  },
  excluded: {},
  message: "<value>",
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `id`                                                                                                   | [components.ComparisonMetricId](../../models/components/comparisonmetricid.md)                         | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `countsInGate`                                                                                         | *boolean*                                                                                              | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `direction`                                                                                            | [components.ComparisonMetricDirection](../../models/components/comparisonmetricdirection.md)           | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `baseline`                                                                                             | *number*                                                                                               | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `candidate`                                                                                            | *number*                                                                                               | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `delta`                                                                                                | *number*                                                                                               | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `verdict`                                                                                              | [components.ComparisonVerdict](../../models/components/comparisonverdict.md)                           | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `evidence`                                                                                             | [components.ComparisonEvidence](../../models/components/comparisonevidence.md)                         | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `flips`                                                                                                | [components.ComparisonFlips](../../models/components/comparisonflips.md)                               | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `excluded`                                                                                             | [components.ComparisonExclusions](../../models/components/comparisonexclusions.md)                     | :heavy_check_mark:                                                                                     | Common records left out of this metric: ``evidence.pairs + errors + unscored`` is ``records.matched``. |
| `goal`                                                                                                 | [components.ComparisonGoal](../../models/components/comparisongoal.md)                                 | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `message`                                                                                              | *string*                                                                                               | :heavy_check_mark:                                                                                     | N/A                                                                                                    |