# ResponsesStreamFrame

## Example Usage

```typescript
import { ResponsesStreamFrame } from "@mistralai/mistralai/models/components";

let value: ResponsesStreamFrame = {
  event: "<value>",
  data: {
    item: {
      id: "<id>",
      summary: [],
      type: "reasoning",
      encryptedContent: null,
      status: null,
    },
    outputIndex: 513754,
    sequenceNumber: 282712,
    type: "response.output_item.added",
  },
};
```

## Fields

| Field                                 | Type                                  | Required                              | Description                           |
| ------------------------------------- | ------------------------------------- | ------------------------------------- | ------------------------------------- |
| `event`                               | *string*                              | :heavy_check_mark:                    | N/A                                   |
| `data`                                | *components.ResponsesStreamFrameData* | :heavy_check_mark:                    | N/A                                   |