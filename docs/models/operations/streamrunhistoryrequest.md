# StreamRunHistoryRequest

## Example Usage

```typescript
import { StreamRunHistoryRequest } from "@mistralai/mistralai/models/operations";

let value: StreamRunHistoryRequest = {
  runId: "639127b9-0127-4b00-9ff8-380dc3a69623",
};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `runId`                                                                                                      | *string*                                                                                                     | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `decodePayloads`                                                                                             | *boolean*                                                                                                    | :heavy_minus_sign:                                                                                           | N/A                                                                                                          |
| `lastEventIdQueryParameter`                                                                                  | *string*                                                                                                     | :heavy_minus_sign:                                                                                           | Resume after this Temporal event ID (exclusive) for the same run.                                            |
| `lastEventID`                                                                                                | *string*                                                                                                     | :heavy_minus_sign:                                                                                           | Resume after this Temporal event ID (exclusive) for the same run. Takes precedence over the query parameter. |