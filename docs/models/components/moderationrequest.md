# ModerationRequest

## Example Usage

```typescript
import { ModerationRequest } from "@mistralai/mistralai/models/components";

let value: ModerationRequest = {
  model: "mistral-moderation-latest",
  inputs: "<value>",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          | Example                                                              |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `model`                                                              | *string*                                                             | :heavy_check_mark:                                                   | ID of the model to use.                                              | mistral-moderation-latest                                            |
| `metadata`                                                           | Record<string, *any*>                                                | :heavy_minus_sign:                                                   | N/A                                                                  |                                                                      |
| `queries`                                                            | Record<string, *string*>                                             | :heavy_minus_sign:                                                   | Named moderation queries to evaluate.                                |                                                                      |
| `inputs`                                                             | *components.ModerationRequestInputs*                                 | :heavy_check_mark:                                                   | Text or content chunks to moderate: one input, or a batch of inputs. |                                                                      |