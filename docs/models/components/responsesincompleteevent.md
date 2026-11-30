# ResponsesIncompleteEvent

## Example Usage

```typescript
import { ResponsesIncompleteEvent } from "@mistralai/mistralai/models/components";

let value: ResponsesIncompleteEvent = {
  response: {
    id: "<id>",
    createdAt: 5148.96,
    model: "ATS",
    object: "response",
    output: [
      {
        id: "<id>",
        summary: [],
        type: "reasoning",
        encryptedContent: null,
        status: null,
      },
    ],
    parallelToolCalls: true,
    toolChoice: "auto",
    tools: [
      {
        name: "<value>",
        strict: null,
        type: "function",
        async: null,
        deferLoading: null,
        description: null,
      },
    ],
  },
  sequenceNumber: 146216,
  type: "response.incomplete",
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `response`                                                                             | [components.CreateResponseResponse](../../models/components/createresponseresponse.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `sequenceNumber`                                                                       | *number*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `type`                                                                                 | *"response.incomplete"*                                                                | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `additionalProperties`                                                                 | Record<string, *any*>                                                                  | :heavy_minus_sign:                                                                     | N/A                                                                                    |