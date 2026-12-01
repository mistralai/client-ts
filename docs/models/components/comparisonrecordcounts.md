# ComparisonRecordCounts

## Example Usage

```typescript
import { ComparisonRecordCounts } from "@mistralai/mistralai/models/components";

let value: ComparisonRecordCounts = {
  matched: 363826,
  contentChanged: 764655,
  ambiguous: 665591,
  onlyInBaseline: 960604,
  onlyInCandidate: 99458,
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `matched`          | *number*           | :heavy_check_mark: | N/A                |
| `contentChanged`   | *number*           | :heavy_check_mark: | N/A                |
| `contentUnknown`   | *number*           | :heavy_minus_sign: | N/A                |
| `ambiguous`        | *number*           | :heavy_check_mark: | N/A                |
| `onlyInBaseline`   | *number*           | :heavy_check_mark: | N/A                |
| `onlyInCandidate`  | *number*           | :heavy_check_mark: | N/A                |