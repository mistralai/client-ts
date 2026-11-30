# ListScorersV1ObservabilityScorersGetRequest

## Example Usage

```typescript
import { ListScorersV1ObservabilityScorersGetRequest } from "@mistralai/mistralai/models/operations";

let value: ListScorersV1ObservabilityScorersGetRequest = {};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `createdByMe`                                                | *boolean*                                                    | :heavy_minus_sign:                                           | Only return scorers created by the current user              |
| `ootb`                                                       | *boolean*                                                    | :heavy_minus_sign:                                           | Only return out-of-the-box scorers                           |
| `q`                                                          | *string*                                                     | :heavy_minus_sign:                                           | Case-insensitive filter on scorer slug, name, or description |
| `pageSize`                                                   | *number*                                                     | :heavy_minus_sign:                                           | N/A                                                          |
| `page`                                                       | *number*                                                     | :heavy_minus_sign:                                           | N/A                                                          |