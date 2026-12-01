# ComparedCandidate

## Example Usage

```typescript
import { ComparedCandidate } from "@mistralai/mistralai/models/components";

let value: ComparedCandidate = {
  run: {
    id: "2f836b93-e3a8-4051-bebb-1009113ad9e1",
    name: "<value>",
    status: "<value>",
    tags: [
      "<value 1>",
      "<value 2>",
    ],
    createdAt: new Date("2025-08-10T04:57:00.679Z"),
    recordCount: 522434,
    failedRecordCount: 971558,
    numGenerations: 54378,
  },
  summary: "<value>",
  gate: {
    decision: "inconclusive",
    reasons: [
      {
        code: "metric_not_comparable",
        message: "<value>",
      },
    ],
  },
  comparability: [
    {
      code: "direction_changed",
      message: "<value>",
    },
  ],
  records: {
    matched: 133215,
    contentChanged: 166314,
    ambiguous: 380619,
    onlyInBaseline: 114125,
    onlyInCandidate: 162823,
  },
  metrics: [
    {
      id: {
        evaluator: "<value>",
        statistic: "<value>",
      },
      countsInGate: true,
      direction: "minimize",
      baseline: 3986.71,
      candidate: 6139.13,
      delta: 4415.58,
      verdict: "worse",
      evidence: {
        pairs: 793670,
      },
      excluded: {},
      message: "<value>",
    },
  ],
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `run`                                                                                  | [components.ComparedRun](../../models/components/comparedrun.md)                       | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `summary`                                                                              | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `gate`                                                                                 | [components.ComparisonGate](../../models/components/comparisongate.md)                 | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `comparability`                                                                        | [components.ComparabilityCheck](../../models/components/comparabilitycheck.md)[]       | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `records`                                                                              | [components.ComparisonRecordCounts](../../models/components/comparisonrecordcounts.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `metrics`                                                                              | [components.ComparisonMetric](../../models/components/comparisonmetric.md)[]           | :heavy_check_mark:                                                                     | N/A                                                                                    |