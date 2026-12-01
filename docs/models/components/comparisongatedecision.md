# ComparisonGateDecision

## Example Usage

```typescript
import { ComparisonGateDecision } from "@mistralai/mistralai/models/components";

let value: ComparisonGateDecision = "fail";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"pass" | "fail" | "inconclusive" | Unrecognized<string>
```