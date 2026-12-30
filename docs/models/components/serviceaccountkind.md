# ServiceAccountKind

Immutable kind of a service account, set at creation.

## Example Usage

```typescript
import { ServiceAccountKind } from "@mistralai/mistralai/models/components";

let value: ServiceAccountKind = "agent";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"service" | "agent" | "app" | Unrecognized<string>
```