# DisplayFormat

How an evaluator's numeric values render: ``percent``, ``integer`` or ``number``.

## Example Usage

```typescript
import { DisplayFormat } from "@mistralai/mistralai/models/components";

let value: DisplayFormat = "percent";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"number" | "percent" | "integer" | Unrecognized<string>
```