# GetPipelineResultFields

## Example Usage

```typescript
import { GetPipelineResultFields } from "@mistralai/mistralai/models/components";

let value: GetPipelineResultFields = {
  fieldDefinitions: [
    {
      name: "<value>",
      label: "<value>",
      type: "FLOAT",
      supportedOperators: [
        "not_in",
      ],
      supportedAggregations: [
        "count",
      ],
    },
  ],
};
```

## Fields

| Field                          | Type                           | Required                       | Description                    |
| ------------------------------ | ------------------------------ | ------------------------------ | ------------------------------ |
| `fieldDefinitions`             | *components.FieldDefinition*[] | :heavy_check_mark:             | N/A                            |