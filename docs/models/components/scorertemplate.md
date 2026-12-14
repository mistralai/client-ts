# ScorerTemplate

A Mistral judge template, read from a reviewed YAML file shipped with Dora.

## Example Usage

```typescript
import { ScorerTemplate } from "@mistralai/mistralai/models/components";

let value: ScorerTemplate = {
  slug: "<value>",
  name: "<value>",
  description:
    "velvety obnoxiously greatly cuddly behind sans yahoo formamide feather fork",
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
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `slug`                                                                                   | *string*                                                                                 | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `name`                                                                                   | *string*                                                                                 | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `description`                                                                            | *string*                                                                                 | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `config`                                                                                 | [components.LlmJudgeConfig](../../models/components/llmjudgeconfig.md)                   | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `variables`                                                                              | [components.ScorerTemplateVariable](../../models/components/scorertemplatevariable.md)[] | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `selectorHint`                                                                           | *string*                                                                                 | :heavy_minus_sign:                                                                       | N/A                                                                                      |