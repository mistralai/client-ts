# DeleteDocumentsByFilterResponse

## Example Usage

```typescript
import { DeleteDocumentsByFilterResponse } from "@mistralai/mistralai/models/components";

let value: DeleteDocumentsByFilterResponse = {
  matched: 696543,
  deletedDocumentIds: [],
  hasMore: false,
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `matched`                                                                                                                      | *number*                                                                                                                       | :heavy_check_mark:                                                                                                             | Number of documents matching the filter when the request ran, including those past the limit of documents deleted per request. |
| `deletedDocumentIds`                                                                                                           | *string*[]                                                                                                                     | :heavy_check_mark:                                                                                                             | Ids of the documents deleted by this request, at most 1000, sorted.                                                            |
| `hasMore`                                                                                                                      | *boolean*                                                                                                                      | :heavy_check_mark:                                                                                                             | Whether documents matching the filter remain past those this request deleted.                                                  |