# ActiveRecordProgress

Per-record live generation counters reported on heartbeats while a record is in flight.

## Example Usage

```typescript
import { ActiveRecordProgress } from "@mistralai/mistralai/models/components";

let value: ActiveRecordProgress = {
  inputRecordId: "d79b7ef6-62e2-41c0-a47b-68e914087da4",
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `inputRecordId`        | *string*               | :heavy_check_mark:     | N/A                    |
| `completedGenerations` | *number*               | :heavy_minus_sign:     | N/A                    |
| `failedGenerations`    | *number*               | :heavy_minus_sign:     | N/A                    |
| `runningGenerations`   | *number*               | :heavy_minus_sign:     | N/A                    |
| `totalGenerations`     | *number*               | :heavy_minus_sign:     | N/A                    |