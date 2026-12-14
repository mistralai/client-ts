# MyApiKeySpendingLimits

## Example Usage

```typescript
import { MyApiKeySpendingLimits } from "@mistralai/mistralai/models/components";

let value: MyApiKeySpendingLimits = {
  apiKeyId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  limits: [],
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                | Example                                                                    |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `apiKeyId`                                                                 | *string*                                                                   | :heavy_check_mark:                                                         | The API key.                                                               | 3fa85f64-5717-4562-b3fc-2c963f66afa6                                       |
| `limits`                                                                   | [components.MySpendingLimit](../../models/components/myspendinglimit.md)[] | :heavy_check_mark:                                                         | The limits that hold the key.                                              |                                                                            |