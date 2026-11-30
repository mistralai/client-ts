# CreateScorerRequest

## Example Usage

```typescript
import { CreateScorerRequest } from "@mistralai/mistralai/models/components";

let value: CreateScorerRequest = {
  name: "<value>",
  kind: "llm_judge",
  config: {
    model: "Durango",
    promptTemplate: "<value>",
    outputSpec: {
      type: "categorical",
      labels: [
        "<value 1>",
        "<value 2>",
      ],
    },
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `name`                                                                 | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `description`                                                          | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `kind`                                                                 | [components.ScorerKind](../../models/components/scorerkind.md)         | :heavy_check_mark:                                                     | N/A                                                                    |
| `config`                                                               | [components.LlmJudgeConfig](../../models/components/llmjudgeconfig.md) | :heavy_check_mark:                                                     | N/A                                                                    |