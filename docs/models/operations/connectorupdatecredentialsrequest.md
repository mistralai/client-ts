# ConnectorUpdateCredentialsRequest

## Example Usage

```typescript
import { ConnectorUpdateCredentialsRequest } from "@mistralai/mistralai/models/operations";

let value: ConnectorUpdateCredentialsRequest = {
  connectorIdOrName: "<value>",
  consumerScope: "organization",
  credentialsCreateOrUpdate: {
    name: "<value>",
  },
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `connectorIdOrName`                                                                                                      | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `consumerScope`                                                                                                          | [operations.ConnectorUpdateCredentialsConsumerScope](../../models/operations/connectorupdatecredentialsconsumerscope.md) | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `credentialsCreateOrUpdate`                                                                                              | [components.CredentialsCreateOrUpdate](../../models/components/credentialscreateorupdate.md)                             | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |