# ScoreMetric

One named number of a run evaluator score. Stored and sent as an ordered list (JSONB keeps no key order).

## Example Usage

```typescript
import { ScoreMetric } from "@mistralai/mistralai/models/components";

let value: ScoreMetric = {
  name: "<value>",
  value: 6972.7,
};
```

## Fields

| Field                         | Type                          | Required                      | Description                   |
| ----------------------------- | ----------------------------- | ----------------------------- | ----------------------------- |
| `name`                        | *string*                      | :heavy_check_mark:            | N/A                           |
| `value`                       | *components.ScoreMetricValue* | :heavy_check_mark:            | N/A                           |