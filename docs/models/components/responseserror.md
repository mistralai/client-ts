# ResponsesError

## Example Usage

```typescript
import { ResponsesError } from "@mistralai/mistralai/models/components";

let value: ResponsesError = {
  code: "image_too_large",
  message: "<value>",
  reason: "invalid_output_format",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `code`                                                                               | [components.Code](../../models/components/code.md)                                   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `message`                                                                            | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `misalignment`                                                                       | [components.ResponsesMisalignment](../../models/components/responsesmisalignment.md) | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `param`                                                                              | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `type`                                                                               | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `reason`                                                                             | [components.ResponsesErrorReason](../../models/components/responseserrorreason.md)   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `additionalProperties`                                                               | Record<string, *any*>                                                                | :heavy_minus_sign:                                                                   | N/A                                                                                  |