# OtelEnumFieldDefinitionSupportedOperator

## Example Usage

```typescript
import { OtelEnumFieldDefinitionSupportedOperator } from "@mistralai/mistralai/models/components";

let value: OtelEnumFieldDefinitionSupportedOperator = "hasAll";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"eq" | "neq" | "lt" | "lte" | "gt" | "gte" | "like" | "ilike" | "not_like" | "not_ilike" | "between" | "not_between" | "in" | "not_in" | "exists" | "not_exists" | "regexp" | "not_regexp" | "contains" | "not_contains" | "has" | "hasAny" | "hasAll" | "hasToken" | Unrecognized<string>
```