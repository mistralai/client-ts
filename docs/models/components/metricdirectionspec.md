# MetricDirectionSpec

Which way a run evaluator metric improves. The main value's direction stays the evaluator's ``direction``.

## Example Usage

```typescript
import { MetricDirectionSpec } from "@mistralai/mistralai/models/components";

let value: MetricDirectionSpec = {
  metric: "<value>",
  direction: "minimize",
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `metric`                                                                                           | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `direction`                                                                                        | [components.MetricDirectionSpecDirection](../../models/components/metricdirectionspecdirection.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |