# UpdateDestinationV1ObservabilityDestinationsDestinationIdPutRequest

## Example Usage

```typescript
import { UpdateDestinationV1ObservabilityDestinationsDestinationIdPutRequest } from "@mistralai/mistralai/models/operations";

let value: UpdateDestinationV1ObservabilityDestinationsDestinationIdPutRequest =
  {
    destinationId: "003a2307-a9ec-4be4-afcc-7d56427acf64",
    updateDestinationRequest: {
      name: "<value>",
      slug: "<value>",
      selectors: [
        {
          sourceKind: "metric",
        },
      ],
      protocol: "grpc",
      insecure: false,
      endpoint: "<value>",
      enabled: false,
    },
  };
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `destinationId`                                                                            | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `updateDestinationRequest`                                                                 | [components.UpdateDestinationRequest](../../models/components/updatedestinationrequest.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |