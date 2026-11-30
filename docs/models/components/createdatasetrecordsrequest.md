# CreateDatasetRecordsRequest

## Example Usage

```typescript
import { CreateDatasetRecordsRequest } from "@mistralai/mistralai/models/components";

let value: CreateDatasetRecordsRequest = {
  records: [],
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `records`                                                                                    | [components.CreateDatasetRecordsItem](../../models/components/createdatasetrecordsitem.md)[] | :heavy_check_mark:                                                                           | Records to add. They are created together: if one is invalid, none is created.               |