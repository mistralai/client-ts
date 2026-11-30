# EmbeddingRequestInputs

Text to embed.


## Supported Types

### `string`

```typescript
const value: string = "<value>";
```

### `components.ImageURLChunk`

```typescript
const value: components.ImageURLChunk = {
  imageUrl: "https://darling-distinction.org",
};
```

### `components.AudioChunk`

```typescript
const value: components.AudioChunk = {
  inputAudio: "<value>",
};
```

### `string[]`

```typescript
const value: string[] = [
  "Embed this sentence.",
  "As well as this one.",
];
```

### `components.EmbeddingInput[]`

```typescript
const value: components.EmbeddingInput[] = [
  "Embed this sentence.",
  "As well as this one.",
];
```

