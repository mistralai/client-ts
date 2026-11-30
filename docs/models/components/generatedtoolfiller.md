# GeneratedToolFiller

A filler the model writes for each call, in the user's language.

`instructions` guide what it says. `fallback` is spoken when it writes none;
without one, the call is silent.

## Example Usage

```typescript
import { GeneratedToolFiller } from "@mistralai/mistralai/models/components";

let value: GeneratedToolFiller = {
  type: "generated",
};
```

## Fields

| Field                 | Type                  | Required              | Description           |
| --------------------- | --------------------- | --------------------- | --------------------- |
| `type`                | *"generated"*         | :heavy_check_mark:    | N/A                   |
| `instructions`        | *string*              | :heavy_minus_sign:    | N/A                   |
| `fallback`            | *components.Fallback* | :heavy_minus_sign:    | N/A                   |