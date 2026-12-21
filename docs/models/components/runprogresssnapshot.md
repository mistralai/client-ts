# RunProgressSnapshot

Ephemeral live progress snapshot reported by a running client on heartbeats.

Cleared when the run reaches a terminal status. Older clients omit it; the UI falls back to
run-level record counters.

## Example Usage

```typescript
import { RunProgressSnapshot } from "@mistralai/mistralai/models/components";

let value: RunProgressSnapshot = {};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `completedGenerations`                                                               | *number*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `failedGenerations`                                                                  | *number*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `runningGenerations`                                                                 | *number*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `totalGenerations`                                                                   | *number*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `activeRecords`                                                                      | [components.ActiveRecordProgress](../../models/components/activerecordprogress.md)[] | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `activeRecordsTotal`                                                                 | *number*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |