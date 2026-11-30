# LlmJudgeConfig

## Example Usage

```typescript
import { LlmJudgeConfig } from "@mistralai/mistralai/models/components";

let value: LlmJudgeConfig = {
  model: "A8",
  promptTemplate: "<value>",
  outputSpec: {
    type: "numeric",
    min: 4399.25,
    max: 6005.68,
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `model`                                                                | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `params`                                                               | [components.LlmJudgeParams](../../models/components/llmjudgeparams.md) | :heavy_minus_sign:                                                     | N/A                                                                    |
| `promptTemplate`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `outputSpec`                                                           | *components.EvaluationResultSpec*                                      | :heavy_check_mark:                                                     | N/A                                                                    |