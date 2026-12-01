# AudioSessionUpdateRequest

## Example Usage

```typescript
import { AudioSessionUpdateRequest } from "@mistralai/mistralai/models/components";

let value: AudioSessionUpdateRequest = {};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `instructions`                                                                         | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `tools`                                                                                | *components.AudioSessionUpdateRequestTool*[]                                           | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `turn`                                                                                 | [components.AudioSessionTurnUpdate](../../models/components/audiosessionturnupdate.md) | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `stt`                                                                                  | [components.AudioSessionSTTUpdate](../../models/components/audiosessionsttupdate.md)   | :heavy_minus_sign:                                                                     | N/A                                                                                    |