# ComparisonVerdict

## Example Usage

```typescript
import { ComparisonVerdict } from "@mistralai/mistralai/models/components";

let value: ComparisonVerdict = "not_tested";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"better" | "worse" | "changed" | "no_detected_difference" | "not_enough_data" | "not_tested" | "not_comparable" | Unrecognized<string>
```