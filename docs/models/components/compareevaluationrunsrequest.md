# CompareEvaluationRunsRequest

## Example Usage

```typescript
import { CompareEvaluationRunsRequest } from "@mistralai/mistralai/models/components";

let value: CompareEvaluationRunsRequest = {
  baselineRunId: "055a0d69-5afb-4c7f-9166-6265f06cd252",
  candidateRunIds: [
    "2eddba2e-6849-409c-a86e-8d83ec1d84d1",
  ],
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `baselineRunId`    | *string*           | :heavy_check_mark: | N/A                |
| `candidateRunIds`  | *string*[]         | :heavy_check_mark: | N/A                |