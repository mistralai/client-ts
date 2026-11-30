# ConnectorDeleteCredentialsRequest

## Example Usage

```typescript
import { ConnectorDeleteCredentialsRequest } from "@mistralai/mistralai/models/operations";

let value: ConnectorDeleteCredentialsRequest = {
  credentialsName: "<value>",
  connectorIdOrName: "<value>",
  consumerScope: "organization",
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `credentialsName`                                                                                                        | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `connectorIdOrName`                                                                                                      | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `consumerScope`                                                                                                          | [operations.ConnectorDeleteCredentialsConsumerScope](../../models/operations/connectordeletecredentialsconsumerscope.md) | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |