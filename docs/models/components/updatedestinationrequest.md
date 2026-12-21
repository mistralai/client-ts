# UpdateDestinationRequest

## Example Usage

```typescript
import { UpdateDestinationRequest } from "@mistralai/mistralai/models/components";

let value: UpdateDestinationRequest = {
  name: "<value>",
  slug: "<value>",
  selectors: [
    {
      sourceKind: "metric",
    },
  ],
  protocol: "http/protobuf",
  insecure: false,
  endpoint: "<value>",
  enabled: false,
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `slug`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `selectors`                                                                                                | [components.PipelineConfigSelector](../../models/components/pipelineconfigselector.md)[]                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `sampling`                                                                                                 | *components.PipelineConfigSampling*                                                                        | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `protocol`                                                                                                 | [components.UpdateDestinationRequestProtocol](../../models/components/updatedestinationrequestprotocol.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `insecure`                                                                                                 | *boolean*                                                                                                  | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `endpoint`                                                                                                 | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `headers`                                                                                                  | Record<string, *string*>                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `enabled`                                                                                                  | *boolean*                                                                                                  | :heavy_check_mark:                                                                                         | N/A                                                                                                        |