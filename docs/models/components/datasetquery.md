# DatasetQuery

The part of its dataset a run evaluated: a `split`, a range (`offset`, `limit`), both (a range
within the split), or a list of `record_ids`.

Null on a run that covers the whole dataset, or that has no dataset.

## Example Usage

```typescript
import { DatasetQuery } from "@mistralai/mistralai/models/components";

let value: DatasetQuery = {};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `offset`                                                                                                                     | *number*                                                                                                                     | :heavy_minus_sign:                                                                                                           | Range selection: index of the first record, in the order the dataset lists its records (within the split when there is one). |
| `limit`                                                                                                                      | *number*                                                                                                                     | :heavy_minus_sign:                                                                                                           | Range selection: most records selected from `offset`. Null means up to the end of the dataset.                               |
| `recordIds`                                                                                                                  | *string*[]                                                                                                                   | :heavy_minus_sign:                                                                                                           | Record selection: the dataset records the run evaluated, in the order it evaluated them.                                     |
| `split`                                                                                                                      | [components.DatasetQuerySplit](../../models/components/datasetquerysplit.md)                                                 | :heavy_minus_sign:                                                                                                           | Split selection: the records whose label at `split.path` equals `split.key`.                                                 |
| `datasetRecordCount`                                                                                                         | *number*                                                                                                                     | :heavy_minus_sign:                                                                                                           | Range or split selection: records in the dataset when the run started. Set by the server.                                    |