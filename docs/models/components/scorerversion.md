# ScorerVersion

## Example Usage

```typescript
import { ScorerVersion } from "@mistralai/mistralai/models/components";

let value: ScorerVersion = {
  version: 966132,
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
  variables: [],
  creatorId: "cdaa6c59-9d1b-4fc4-b45c-20e1da33091d",
  createdAt: new Date("2024-03-20T00:58:28.584Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `version`                                                                                     | *number*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `config`                                                                                      | [components.LlmJudgeConfig](../../models/components/llmjudgeconfig.md)                        | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `variables`                                                                                   | *string*[]                                                                                    | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `creatorId`                                                                                   | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `creatorType`                                                                                 | [components.PrincipalType](../../models/components/principaltype.md)                          | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |