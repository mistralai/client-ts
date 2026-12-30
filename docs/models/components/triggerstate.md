# TriggerState

## Example Usage

```typescript
import { TriggerState } from "@mistralai/mistralai/models/components";

let value: TriggerState = "deactivated_by_user";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"active" | "deactivated_by_user" | "deactivated_after_repeated_failures" | "deactivated_by_mistral" | Unrecognized<string>
```