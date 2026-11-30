# EvaluationRunRunScoreV2

A run evaluator's score: a per-record score plus its metrics.

## Example Usage

```typescript
import { EvaluationRunRunScoreV2 } from "@mistralai/mistralai/models/components";

let value: EvaluationRunRunScoreV2 = {
  id: "d480c86b-be0d-4ad6-a5eb-fc51fae63a7b",
  createdAt: new Date("2026-12-25T19:16:07.281Z"),
  updatedAt: new Date("2026-06-17T05:58:17.146Z"),
  deletedAt: new Date("2024-11-21T01:07:06.423Z"),
  value: null,
  metadata: {
    "key": "<value>",
    "key1": "<value>",
  },
  status: "<value>",
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `id`                                                                                          | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `updatedAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `deletedAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `value`                                                                                       | *any*                                                                                         | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `rationale`                                                                                   | *string*                                                                                      | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `metadata`                                                                                    | Record<string, *any*>                                                                         | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `status`                                                                                      | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `error`                                                                                       | *string*                                                                                      | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `metrics`                                                                                     | [components.ScoreMetric](../../models/components/scoremetric.md)[]                            | :heavy_minus_sign:                                                                            | N/A                                                                                           |