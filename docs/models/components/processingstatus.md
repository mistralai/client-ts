# ProcessingStatus

## Example Usage

```typescript
import { ProcessingStatus } from "@mistralai/mistralai/models/components";

let value: ProcessingStatus = {
  documentId: "b6546be6-ef08-4fc4-a5f7-cccbe7663778",
  processStatus: "noop",
  processingStatus: "<value>",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `documentId`                                                                                                         | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `processStatus`                                                                                                      | [components.ProcessStatus](../../models/components/processstatus.md)                                                 | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `processErrorCode`                                                                                                   | [components.DocumentProcessErrorCode](../../models/components/documentprocesserrorcode.md)                           | :heavy_minus_sign:                                                                                                   | Why processing failed, when the cause is outside the document. Set only when `process_status` is `error`.            |
| ~~`processingStatus`~~                                                                                               | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | :warning: **DEPRECATED**: This will be removed in a future release, please migrate away from it as soon as possible. |