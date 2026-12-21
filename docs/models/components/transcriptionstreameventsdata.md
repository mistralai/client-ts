# TranscriptionStreamEventsData


## Supported Types

### `components.TranscriptionStreamDone`

```typescript
const value: components.TranscriptionStreamDone = {
  model: "Charger",
  text: "<value>",
  usage: {},
  type: "transcription.done",
  language: "<value>",
};
```

### `components.TranscriptionStreamFlushDone`

```typescript
const value: components.TranscriptionStreamFlushDone = {
  type: "transcription.flush_done",
};
```

### `components.TranscriptionStreamLanguage`

```typescript
const value: components.TranscriptionStreamLanguage = {
  type: "transcription.language",
  audioLanguage: "<value>",
};
```

### `components.TranscriptionStreamSegmentDelta`

```typescript
const value: components.TranscriptionStreamSegmentDelta = {
  type: "transcription.segment",
  text: "<value>",
  start: 2412.74,
  end: null,
};
```

### `components.TranscriptionStreamTextDelta`

```typescript
const value: components.TranscriptionStreamTextDelta = {
  type: "transcription.text.delta",
  text: "<value>",
};
```

### `components.TurnDetectionEagerEndEvent`

```typescript
const value: components.TurnDetectionEagerEndEvent = {
  timeS: 7906.44,
  type: "turn.eager_end",
};
```

### `components.TurnDetectionEndEvent`

```typescript
const value: components.TurnDetectionEndEvent = {
  timeS: 6678.63,
  type: "turn.end",
  endReason: "threshold",
};
```

### `components.TurnDetectionResumeEvent`

```typescript
const value: components.TurnDetectionResumeEvent = {
  timeS: 620.27,
  type: "turn.resume",
};
```

### `components.TurnDetectionStartEvent`

```typescript
const value: components.TurnDetectionStartEvent = {
  timeS: 7801.22,
  type: "turn.start",
};
```

