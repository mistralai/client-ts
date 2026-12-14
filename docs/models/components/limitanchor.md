# LimitAnchor

Where a limit's windows are counted from.

## Example Usage

```typescript
import { LimitAnchor } from "@mistralai/mistralai/models/components";

let value: LimitAnchor = "calendar";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"calendar" | "start" | "first_use" | Unrecognized<string>
```