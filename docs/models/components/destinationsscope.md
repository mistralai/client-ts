# DestinationsScope

Which destinations are listed: those of every workspace of the organization, or those of the session's workspace.

## Example Usage

```typescript
import { DestinationsScope } from "@mistralai/mistralai/models/components";

let value: DestinationsScope = "organization";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"organization" | "workspace" | Unrecognized<string>
```