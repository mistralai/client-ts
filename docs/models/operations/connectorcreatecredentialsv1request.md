# ConnectorCreateCredentialsV1Request

## Example Usage

```typescript
import { ConnectorCreateCredentialsV1Request } from "@mistralai/mistralai/models/operations";

let value: ConnectorCreateCredentialsV1Request = {
  connectorIdOrName: "<value>",
  consumerScope: "workspace",
  credentialsCreateOrUpdate: {
    name: "<value>",
  },
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `connectorIdOrName`                                                                                                          | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `consumerScope`                                                                                                              | [operations.ConnectorCreateCredentialsV1ConsumerScope](../../models/operations/connectorcreatecredentialsv1consumerscope.md) | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `credentialsCreateOrUpdate`                                                                                                  | [components.CredentialsCreateOrUpdate](../../models/components/credentialscreateorupdate.md)                                 | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |