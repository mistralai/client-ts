# TranscriptionStreamEventTypes

## Example Usage

```typescript
import { TranscriptionStreamEventTypes } from "@mistralai/mistralai/models/components";

let value: TranscriptionStreamEventTypes = "turn.eager_end";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"transcription.language" | "transcription.segment" | "transcription.text.delta" | "transcription.done" | "transcription.flush_done" | "turn.start" | "turn.eager_end" | "turn.resume" | "turn.end" | Unrecognized<string>
```