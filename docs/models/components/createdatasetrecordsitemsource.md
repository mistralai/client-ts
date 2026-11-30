# CreateDatasetRecordsItemSource

Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.

## Example Usage

```typescript
import { CreateDatasetRecordsItemSource } from "@mistralai/mistralai/models/components";

let value: CreateDatasetRecordsItemSource = "DIRECT_INPUT";
```

## Values

```typescript
"DIRECT_INPUT" | "TELEMETRY_SPAN"
```