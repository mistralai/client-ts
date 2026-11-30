# DisplaySpec

How the UI renders an evaluator's numeric values (scores, score-scale statistics, goal thresholds).

Display only: stored values and computed statistics never change. ``percent`` reads the value as a
fraction (0.63 renders as 63%), ``integer`` rounds it, ``number`` renders ``decimals`` decimals.
``unit`` is a free suffix ("s", "ms", "chars"), not allowed with ``percent`` (its ``%`` is the unit).
All fields unset = the default rendering.

``metric`` (run evaluators only) names the run evaluator metric this format applies to. Without it, the
spec formats the main value and is the default format of every metric.

## Example Usage

```typescript
import { DisplaySpec } from "@mistralai/mistralai/models/components";

let value: DisplaySpec = {};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `format`                                                             | [components.DisplayFormat](../../models/components/displayformat.md) | :heavy_minus_sign:                                                   | N/A                                                                  |
| `unit`                                                               | *string*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `decimals`                                                           | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `metric`                                                             | *string*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |