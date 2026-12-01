# EvaluationRunsComparison

## Example Usage

```typescript
import { EvaluationRunsComparison } from "@mistralai/mistralai/models/components";

let value: EvaluationRunsComparison = {
  baseline: {
    id: "e009e52e-41b7-4112-823d-137f9693e057",
    name: "<value>",
    status: "<value>",
    tags: [],
    createdAt: new Date("2025-12-17T18:11:44.276Z"),
    recordCount: 775899,
    failedRecordCount: 637768,
    numGenerations: 926122,
  },
  candidates: [],
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `baseline`                                                                     | [components.ComparedRun](../../models/components/comparedrun.md)               | :heavy_check_mark:                                                             | N/A                                                                            |
| `candidates`                                                                   | [components.ComparedCandidate](../../models/components/comparedcandidate.md)[] | :heavy_check_mark:                                                             | N/A                                                                            |