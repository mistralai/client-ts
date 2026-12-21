# DestinationsResponse

## Example Usage

```typescript
import { DestinationsResponse } from "@mistralai/mistralai/models/components";

let value: DestinationsResponse = {
  destinations: {
    count: 294970,
  },
  scope: "organization",
};
```

## Fields

| Field                                                                                                             | Type                                                                                                              | Required                                                                                                          | Description                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `destinations`                                                                                                    | [components.PaginatedResultDestination](../../models/components/paginatedresultdestination.md)                    | :heavy_check_mark:                                                                                                | N/A                                                                                                               |
| `scope`                                                                                                           | [components.DestinationsScope](../../models/components/destinationsscope.md)                                      | :heavy_check_mark:                                                                                                | Which destinations are listed: those of every workspace of the organization, or those of the session's workspace. |