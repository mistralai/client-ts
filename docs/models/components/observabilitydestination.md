# ObservabilityDestination

## Example Usage

```typescript
import { ObservabilityDestination } from "@mistralai/mistralai/models/components";

let value: ObservabilityDestination = {
  id: "d60fd72e-7c75-4db3-9c83-a7c202c68ed7",
  workspaceId: "e4a00f72-5643-4e7d-897a-cd24bbd83a16",
  name: "<value>",
  slug: "<value>",
  enabled: true,
  selectors: [],
  sampling: {
    type: "attribute_hash",
    attribute: "<value>",
    percentage: 8600.02,
  },
  protocol: "http/protobuf",
  endpoint: "<value>",
  insecure: true,
  headerNames: [
    "<value 1>",
    "<value 2>",
  ],
  createdAt: new Date("2026-11-07T06:07:34.372Z"),
  updatedAt: new Date("2025-02-26T20:53:55.414Z"),
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                       | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `workspaceId`                                                                                              | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `name`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `slug`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `enabled`                                                                                                  | *boolean*                                                                                                  | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `selectors`                                                                                                | [components.PipelineConfigSelector](../../models/components/pipelineconfigselector.md)[]                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `sampling`                                                                                                 | *components.PipelineConfigSampling*                                                                        | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `protocol`                                                                                                 | [components.ObservabilityDestinationProtocol](../../models/components/observabilitydestinationprotocol.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `endpoint`                                                                                                 | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `insecure`                                                                                                 | *boolean*                                                                                                  | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `headerNames`                                                                                              | *string*[]                                                                                                 | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `createdAt`                                                                                                | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)              | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `updatedAt`                                                                                                | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)              | :heavy_check_mark:                                                                                         | N/A                                                                                                        |