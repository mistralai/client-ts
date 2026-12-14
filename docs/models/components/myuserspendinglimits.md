# MyUserSpendingLimits

## Example Usage

```typescript
import { MyUserSpendingLimits } from "@mistralai/mistralai/models/components";

let value: MyUserSpendingLimits = {
  exempt: false,
  limits: [],
};
```

## Fields

| Field                                                                                                                               | Type                                                                                                                                | Required                                                                                                                            | Description                                                                                                                         | Example                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `exempt`                                                                                                                            | *boolean*                                                                                                                           | :heavy_check_mark:                                                                                                                  | Whether an exemption, the user's own or a group's, frees them from the default every user gets, with no limit of their own instead. | false                                                                                                                               |
| `limits`                                                                                                                            | [components.MySpendingLimit](../../models/components/myspendinglimit.md)[]                                                          | :heavy_check_mark:                                                                                                                  | The limits that hold the user.                                                                                                      |                                                                                                                                     |