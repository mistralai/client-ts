# AmazonConnectContact

Contact metadata recorded when Amazon Connect starts a session.

## Example Usage

```typescript
import { AmazonConnectContact } from "@mistralai/mistralai/models/components";

let value: AmazonConnectContact = {
  type: "amazon_connect",
  contextId: "<id>",
};
```

## Fields

| Field                              | Type                               | Required                           | Description                        |
| ---------------------------------- | ---------------------------------- | ---------------------------------- | ---------------------------------- |
| `type`                             | *"amazon_connect"*                 | :heavy_check_mark:                 | N/A                                |
| `contextId`                        | *string*                           | :heavy_check_mark:                 | Amazon Connect session context ID. |
| `instanceArn`                      | *string*                           | :heavy_minus_sign:                 | N/A                                |
| `instanceId`                       | *string*                           | :heavy_minus_sign:                 | N/A                                |
| `contactArn`                       | *string*                           | :heavy_minus_sign:                 | N/A                                |
| `contactId`                        | *string*                           | :heavy_minus_sign:                 | N/A                                |
| `callerNumber`                     | *string*                           | :heavy_minus_sign:                 | N/A                                |
| `calledNumber`                     | *string*                           | :heavy_minus_sign:                 | N/A                                |
| `channel`                          | *string*                           | :heavy_minus_sign:                 | N/A                                |