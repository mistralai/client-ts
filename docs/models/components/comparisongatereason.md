# ComparisonGateReason

## Example Usage

```typescript
import { ComparisonGateReason } from "@mistralai/mistralai/models/components";

let value: ComparisonGateReason = {
  code: "nothing_tested",
  message: "<value>",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `code`                                                                                     | [components.ComparisonGateReasonCode](../../models/components/comparisongatereasoncode.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `metricId`                                                                                 | [components.ComparisonMetricId](../../models/components/comparisonmetricid.md)             | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `message`                                                                                  | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |