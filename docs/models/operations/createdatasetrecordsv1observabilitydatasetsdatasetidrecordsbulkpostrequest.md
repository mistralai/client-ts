# CreateDatasetRecordsV1ObservabilityDatasetsDatasetIdRecordsBulkPostRequest

## Example Usage

```typescript
import { CreateDatasetRecordsV1ObservabilityDatasetsDatasetIdRecordsBulkPostRequest } from "@mistralai/mistralai/models/operations";

let value:
  CreateDatasetRecordsV1ObservabilityDatasetsDatasetIdRecordsBulkPostRequest = {
    datasetId: "<id>",
    createDatasetRecordsRequest: {
      records: [
        {
          payload: {},
        },
      ],
    },
  };
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `datasetId`                                                                                      | *string*                                                                                         | :heavy_check_mark:                                                                               | Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs. |
| `createDatasetRecordsRequest`                                                                    | [components.CreateDatasetRecordsRequest](../../models/components/createdatasetrecordsrequest.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |