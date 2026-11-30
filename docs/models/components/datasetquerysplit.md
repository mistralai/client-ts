# DatasetQuerySplit

The split a run evaluated: the records whose label at `path` equals `key`.

## Example Usage

```typescript
import { DatasetQuerySplit } from "@mistralai/mistralai/models/components";

let value: DatasetQuerySplit = {
  key: "<key>",
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `key`                                                                                    | *string*                                                                                 | :heavy_check_mark:                                                                       | The split the selected records carry as their label, e.g. `test`.                        |
| `path`                                                                                   | *string*                                                                                 | :heavy_minus_sign:                                                                       | Where the label is read in each record: `payload` or `properties`, then the nested keys. |
| `recordCount`                                                                            | *number*                                                                                 | :heavy_minus_sign:                                                                       | Records in the split when the run started. Set by the server.                            |