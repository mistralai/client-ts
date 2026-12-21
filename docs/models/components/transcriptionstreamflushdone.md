# TranscriptionStreamFlushDone

Every word spoken before the client's `input_audio.flush_now` has been sent.

## Example Usage

```typescript
import { TranscriptionStreamFlushDone } from "@mistralai/mistralai/models/components";

let value: TranscriptionStreamFlushDone = {
  type: "transcription.flush_done",
};
```

## Fields

| Field                        | Type                         | Required                     | Description                  |
| ---------------------------- | ---------------------------- | ---------------------------- | ---------------------------- |
| `type`                       | *"transcription.flush_done"* | :heavy_check_mark:           | N/A                          |