# CreateDatasetRecordsResponse

## Example Usage

```typescript
import { CreateDatasetRecordsResponse } from "@mistralai/mistralai/models/components";

let value: CreateDatasetRecordsResponse = {
  records: [
    {
      id: "52b36a3d-1a17-4dbe-b6e0-fe61ebed7cad",
      createdAt: new Date("2024-01-12T07:13:53.128Z"),
      updatedAt: new Date("2026-10-31T12:36:38.001Z"),
      deletedAt: new Date("2025-01-29T02:36:20.615Z"),
      datasetId: "20138667-e712-41dc-ba21-8774726313ff",
      payload: {
        "key": "<value>",
        "key1": "<value>",
      },
      properties: {},
      source: "UPLOADED_FILE",
    },
  ],
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `records`                                                              | [components.DatasetRecord](../../models/components/datasetrecord.md)[] | :heavy_check_mark:                                                     | The created records, in the request order.                             |