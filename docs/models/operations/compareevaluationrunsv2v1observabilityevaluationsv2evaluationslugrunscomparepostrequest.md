# CompareEvaluationRunsV2V1ObservabilityEvaluationsV2EvaluationSlugRunsComparePostRequest

## Example Usage

```typescript
import {
  CompareEvaluationRunsV2V1ObservabilityEvaluationsV2EvaluationSlugRunsComparePostRequest,
} from "@mistralai/mistralai/models/operations";

let value:
  CompareEvaluationRunsV2V1ObservabilityEvaluationsV2EvaluationSlugRunsComparePostRequest =
    {
      evaluationSlug: "<value>",
      compareEvaluationRunsRequest: {
        baselineRunId: "545995d5-85a2-4e83-99f3-7d6152d8ac14",
        candidateRunIds: [
          "d540bbe3-63da-4174-ba7d-b5e7f7fc6e22",
          "7c961686-6a43-4b7c-a5b2-db931712df46",
          "f886f126-3bab-423e-a27c-8bda4ba8c86a",
        ],
      },
    };
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `evaluationSlug`                                                                                   | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `compareEvaluationRunsRequest`                                                                     | [components.CompareEvaluationRunsRequest](../../models/components/compareevaluationrunsrequest.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |