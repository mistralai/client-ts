# ComparabilityCheckCode

## Example Usage

```typescript
import { ComparabilityCheckCode } from "@mistralai/mistralai/models/components";

let value: ComparabilityCheckCode = "judge_changed";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"dataset_differs" | "no_common_records" | "content_changed" | "num_generations_changed" | "evaluator_missing" | "evaluator_spec_changed" | "goal_changed" | "direction_changed" | "judge_changed" | "run_in_progress" | "run_not_completed" | "error_rate_high" | Unrecognized<string>
```