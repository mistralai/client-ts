# RealtimeTranscriptionInputAudioFlushNow

Emit every word spoken so far without waiting for the transcription delay; the
stream goes on. Answered by `transcription.flush_done`. Unlike `input_audio.flush`,
which ends the segment.

## Example Usage

```typescript
import { RealtimeTranscriptionInputAudioFlushNow } from "@mistralai/mistralai/models/components";

let value: RealtimeTranscriptionInputAudioFlushNow = {};
```

## Fields

| Field                     | Type                      | Required                  | Description               |
| ------------------------- | ------------------------- | ------------------------- | ------------------------- |
| `type`                    | *"input_audio.flush_now"* | :heavy_minus_sign:        | N/A                       |