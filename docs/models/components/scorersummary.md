# ScorerSummary

## Example Usage

```typescript
import { ScorerSummary } from "@mistralai/mistralai/models/components";

let value: ScorerSummary = {
  slug: "<value>",
  name: "<value>",
  description: "nasalise ugh menacing stained before",
  kind: "llm_judge",
  isOotb: true,
  creatorId: "8433ac68-89f7-4377-970c-9d3c6d771779",
  createdAt: new Date("2024-11-24T02:41:30.656Z"),
  updatedAt: new Date("2026-10-18T12:06:41.832Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `slug`                                                                                        | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `name`                                                                                        | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `description`                                                                                 | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `kind`                                                                                        | [components.ScorerKind](../../models/components/scorerkind.md)                                | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `isOotb`                                                                                      | *boolean*                                                                                     | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `creatorId`                                                                                   | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `creatorType`                                                                                 | [components.PrincipalType](../../models/components/principaltype.md)                          | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `updatedAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |