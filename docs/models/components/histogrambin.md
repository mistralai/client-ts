# HistogramBin

One bin of a numeric evaluator's score histogram: the scores from ``start`` up to ``end``.

A bin includes ``start`` and excludes ``end``, except the last bin, which includes ``end``. The
first and last bins also count the scores below and above the range.

## Example Usage

```typescript
import { HistogramBin } from "@mistralai/mistralai/models/components";

let value: HistogramBin = {
  start: 3742.82,
  end: 2691.08,
  count: 620561,
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `start`            | *number*           | :heavy_check_mark: | N/A                |
| `end`              | *number*           | :heavy_check_mark: | N/A                |
| `count`            | *number*           | :heavy_check_mark: | N/A                |