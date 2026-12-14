# DeleteDocumentsByFilterV1ContextSearchIndexesIndexNameDocumentsDeletePostRequest

## Example Usage

```typescript
import { DeleteDocumentsByFilterV1ContextSearchIndexesIndexNameDocumentsDeletePostRequest } from "@mistralai/mistralai/models/operations";

let value:
  DeleteDocumentsByFilterV1ContextSearchIndexesIndexNameDocumentsDeletePostRequest =
    {
      indexName: "<value>",
      deleteDocumentsByFilterRequest: {
        filter: {
          type: "and",
          matches: [
            {
              type: "equal",
              field: "<value>",
              value: 1315.17,
            },
          ],
        },
      },
    };
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `indexName`                                                                                            | *string*                                                                                               | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `deleteDocumentsByFilterRequest`                                                                       | [components.DeleteDocumentsByFilterRequest](../../models/components/deletedocumentsbyfilterrequest.md) | :heavy_check_mark:                                                                                     | N/A                                                                                                    |