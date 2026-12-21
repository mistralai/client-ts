# EvaluationRunRecordFilterInput

## Example Usage

```typescript
import { EvaluationRunRecordFilterInput } from "@mistralai/mistralai/models/components";

let value: EvaluationRunRecordFilterInput = {};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `inputFilters`                                                                             | [components.ContentSearchFilterGroup](../../models/components/contentsearchfiltergroup.md) | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `outputFilters`                                                                            | [components.ContentSearchFilterGroup](../../models/components/contentsearchfiltergroup.md) | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `scoreFilters`                                                                             | [components.ScoreFilterGroup](../../models/components/scorefiltergroup.md)                 | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `goalFilters`                                                                              | [components.GoalStatusFilterGroup](../../models/components/goalstatusfiltergroup.md)       | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `statuses`                                                                                 | [components.RecordExecutionStatus](../../models/components/recordexecutionstatus.md)[]     | :heavy_minus_sign:                                                                         | Keep records whose execution status is one of these values.                                |
| `sort`                                                                                     | *components.Sort*                                                                          | :heavy_minus_sign:                                                                         | N/A                                                                                        |