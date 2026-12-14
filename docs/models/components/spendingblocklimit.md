# SpendingBlockLimit

## Example Usage

```typescript
import { SpendingBlockLimit } from "@mistralai/mistralai/models/components";

let value: SpendingBlockLimit = {
  product: "all",
  period: "month",
  amount: 100,
  currency: "EUR",
  resetsAt: new Date("2026-12-01T00:00:00Z"),
  locked: false,
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   | Example                                                                                       |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `product`                                                                                     | *string*                                                                                      | :heavy_check_mark:                                                                            | The usage the limit counts.                                                                   | all                                                                                           |
| `period`                                                                                      | *string*                                                                                      | :heavy_check_mark:                                                                            | The unit of the limit's window.                                                               | month                                                                                         |
| `amount`                                                                                      | *number*                                                                                      | :heavy_check_mark:                                                                            | The limit, in `currency`.                                                                     | 100                                                                                           |
| `currency`                                                                                    | *string*                                                                                      | :heavy_check_mark:                                                                            | The limit's currency.                                                                         | EUR                                                                                           |
| `resetsAt`                                                                                    | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | When the limit's window ends. `null` for a limit that never resets.                           | 2026-12-01T00:00:00Z                                                                          |
| `locked`                                                                                      | *boolean*                                                                                     | :heavy_check_mark:                                                                            | Whether Mistral set the limit: the organization's admins can't raise it.                      | false                                                                                         |