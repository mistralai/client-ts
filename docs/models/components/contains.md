# Contains

The array field contains any or all of the supplied values.

## Example Usage

```typescript
import { Contains } from "@mistralai/mistralai/models/components";

let value: Contains = {
  type: "contains",
  field: "<value>",
  values: [
    8326.99,
  ],
  mode: "any",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `type`                                             | *"contains"*                                       | :heavy_check_mark:                                 | N/A                                                |
| `field`                                            | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `values`                                           | *components.ContainsValue*[]                       | :heavy_check_mark:                                 | N/A                                                |
| `mode`                                             | [components.Mode](../../models/components/mode.md) | :heavy_check_mark:                                 | N/A                                                |