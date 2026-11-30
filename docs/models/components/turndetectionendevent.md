# TurnDetectionEndEvent

## Example Usage

```typescript
import { TurnDetectionEndEvent } from "@mistralai/mistralai/models/components";

let value: TurnDetectionEndEvent = {
  timeS: 6678.63,
  type: "turn.end",
  endReason: "threshold",
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `timeS`                                                                                | *number*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `type`                                                                                 | *"turn.end"*                                                                           | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `endReason`                                                                            | [components.TurnDetectionEndReason](../../models/components/turndetectionendreason.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |