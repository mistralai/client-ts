# ComparisonGate

## Example Usage

```typescript
import { ComparisonGate } from "@mistralai/mistralai/models/components";

let value: ComparisonGate = {
  decision: "fail",
  reasons: [
    {
      code: "metric_not_comparable",
      message: "<value>",
    },
  ],
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `decision`                                                                             | [components.ComparisonGateDecision](../../models/components/comparisongatedecision.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `reasons`                                                                              | [components.ComparisonGateReason](../../models/components/comparisongatereason.md)[]   | :heavy_check_mark:                                                                     | N/A                                                                                    |