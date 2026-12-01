# ComparisonExclusions

Common records left out of this metric: ``evidence.pairs + errors + unscored`` is ``records.matched``.

## Example Usage

```typescript
import { ComparisonExclusions } from "@mistralai/mistralai/models/components";

let value: ComparisonExclusions = {};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `errors`           | *number*           | :heavy_minus_sign: | N/A                |
| `newErrors`        | *number*           | :heavy_minus_sign: | N/A                |
| `unscored`         | *number*           | :heavy_minus_sign: | N/A                |