# MissingGoalItem

A goal that fails with no number to show: a run evaluator goal on a metric the scorer did not return,
or a goal whose statistic has no value and whose coverage is below its ``min_coverage``.

Kept out of ``results`` so ``GoalResultItem.actual`` stays a number for clients that require one.

## Example Usage

```typescript
import { MissingGoalItem } from "@mistralai/mistralai/models/components";

let value: MissingGoalItem = {
  metric: "<value>",
  operator: "<value>",
  message: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `metric`           | *string*           | :heavy_check_mark: | N/A                |
| `operator`         | *string*           | :heavy_check_mark: | N/A                |
| `target`           | *number*           | :heavy_minus_sign: | N/A                |
| `targetMin`        | *number*           | :heavy_minus_sign: | N/A                |
| `targetMax`        | *number*           | :heavy_minus_sign: | N/A                |
| `message`          | *string*           | :heavy_check_mark: | N/A                |