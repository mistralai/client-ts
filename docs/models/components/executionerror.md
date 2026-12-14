# ExecutionError

## Example Usage

```typescript
import { ExecutionError } from "@mistralai/mistralai/models/components";

let value: ExecutionError = {
  code: "<value>",
  detail: "<value>",
};
```

## Fields

| Field                                               | Type                                                | Required                                            | Description                                         |
| --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| `code`                                              | *string*                                            | :heavy_check_mark:                                  | The error code, such as WF_1116                     |
| `detail`                                            | *string*                                            | :heavy_check_mark:                                  | What stopped the execution, and what to do about it |