# DocumentProcessErrorCode

Why a document's processing failed, when the cause is outside the document itself.

Values:
    BILLING_REFUSED: the organization's billing refused the model calls processing needs (failed payment,
        pending API tier or exhausted budget).

## Example Usage

```typescript
import { DocumentProcessErrorCode } from "@mistralai/mistralai/models/components";

let value: DocumentProcessErrorCode = "billing_refused";
```

## Values

```typescript
"billing_refused"
```