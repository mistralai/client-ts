# StreamRunHistoryResponseBody

Stream of Server-Sent Events (SSE): `history_event` events carry a single Temporal HistoryEvent JSON object matching `GET /v1/workflows/runs/{run_id}/history`; `done` marks clean completion of the run history; `error` events carry a StreamError payload.

## Example Usage

```typescript
import { StreamRunHistoryResponseBody } from "@mistralai/mistralai/models/operations";

let value: StreamRunHistoryResponseBody = {};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `event`                                                                              | [operations.StreamRunHistoryEvent](../../models/operations/streamrunhistoryevent.md) | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `id`                                                                                 | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `retry`                                                                              | *number*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `data`                                                                               | *operations.StreamRunHistoryData*                                                    | :heavy_minus_sign:                                                                   | N/A                                                                                  |