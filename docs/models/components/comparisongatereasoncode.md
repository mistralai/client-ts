# ComparisonGateReasonCode

## Example Usage

```typescript
import { ComparisonGateReasonCode } from "@mistralai/mistralai/models/components";

let value: ComparisonGateReasonCode = "no_common_records";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"run_in_progress" | "run_not_completed" | "error_rate_high" | "dataset_differs" | "no_common_records" | "metric_worse" | "metric_not_comparable" | "no_metric_in_gate" | "nothing_tested" | "no_proven_regression" | Unrecognized<string>
```