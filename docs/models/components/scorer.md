# Scorer

## Example Usage

```typescript
import { Scorer } from "@mistralai/mistralai/models/components";

let value: Scorer = {
  slug: "<value>",
  name: "<value>",
  description: "since worth intent casement loosely perfectly detective",
  kind: "llm_judge",
  latestVersion: {
    version: 174277,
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
    variables: [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
    creatorId: "5920b807-fb1a-448f-a3f5-bbcb02e4b457",
    createdAt: new Date("2024-09-04T09:55:51.734Z"),
  },
  createdAt: new Date("2024-03-16T09:57:01.028Z"),
  updatedAt: new Date("2024-04-20T14:25:34.231Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `slug`                                                                                        | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `name`                                                                                        | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `description`                                                                                 | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `kind`                                                                                        | [components.ScorerKind](../../models/components/scorerkind.md)                                | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `latestVersion`                                                                               | [components.ScorerVersion](../../models/components/scorerversion.md)                          | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `updatedAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |