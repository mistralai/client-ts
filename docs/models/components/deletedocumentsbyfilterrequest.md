# DeleteDocumentsByFilterRequest

## Example Usage

```typescript
import { DeleteDocumentsByFilterRequest } from "@mistralai/mistralai/models/components";

let value: DeleteDocumentsByFilterRequest = {
  filter: {
    type: "or",
    matches: [],
  },
};
```

## Fields

| Field                                                                                                                                                  | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `filter`                                                                                                                                               | *components.DeleteDocumentsByFilterRequestFilter*                                                                                                      | :heavy_check_mark:                                                                                                                                     | Documents with at least one chunk matching this filter are deleted, every chunk included. Every `and` and `or` in it must hold at least one condition. |