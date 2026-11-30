# SimpleNumericStatisticSpec

A scalar numeric reduction (``avg``/``sum``/``min``/``max``/``std``/``count``).

``weight_key`` (``avg`` only) turns the mean into a weighted mean, ``sum(w * x) / sum(w)``, where
each score's weight ``w`` is read from its ``metadata`` under that key. Scores whose weight is
missing, non-numeric or negative are left out of that statistic.

## Example Usage

```typescript
import { SimpleNumericStatisticSpec } from "@mistralai/mistralai/models/components";

let value: SimpleNumericStatisticSpec = {
  kind: "sum",
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `kind`                                                                                                 | [components.SimpleNumericStatisticSpecKind](../../models/components/simplenumericstatisticspeckind.md) | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `weightKey`                                                                                            | *string*                                                                                               | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `goal`                                                                                                 | [components.GoalSpec](../../models/components/goalspec.md)                                             | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |