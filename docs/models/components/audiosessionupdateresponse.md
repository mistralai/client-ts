# AudioSessionUpdateResponse

The session the update was sent to. The agent applies the update at its
next turn boundary and reports the outcome through the `session_updated`
and `session_update_failed` webhooks.

## Example Usage

```typescript
import { AudioSessionUpdateResponse } from "@mistralai/mistralai/models/components";

let value: AudioSessionUpdateResponse = {
  id: "cc553e31-e649-4849-8066-2d6a1fcd3071",
  status: "active",
  numParticipants: 633309,
  createdAt: new Date("2024-04-09T05:05:26.263Z"),
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                       | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `status`                                                                                                   | [components.AudioSessionUpdateResponseStatus](../../models/components/audiosessionupdateresponsestatus.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `numParticipants`                                                                                          | *number*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `createdAt`                                                                                                | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)              | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `phoneCall`                                                                                                | [components.AudioSessionPhoneCall](../../models/components/audiosessionphonecall.md)                       | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `bridgeMetadata`                                                                                           | [components.AmazonConnectContact](../../models/components/amazonconnectcontact.md)                         | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |