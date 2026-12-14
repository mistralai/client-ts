# LimitSource

Where a limit that holds a user or an API key on their own comes from (see `resolve_holding`).

## Example Usage

```typescript
import { LimitSource } from "@mistralai/mistralai/models/components";

let value: LimitSource = "group";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"override" | "group" | "default" | Unrecognized<string>
```