# ModerationRequestInputs

Text or content chunks to moderate: one input, or a batch of inputs.


## Supported Types

### `string`

```typescript
const value: string = "<value>";
```

### `string[]`

```typescript
const value: string[] = [
  "<value 1>",
  "<value 2>",
];
```

### `components.ModerationContentChunk[]`

```typescript
const value: components.ModerationContentChunk[] = [
  {
    imageUrl: {
      url: "https://showy-arcade.com",
    },
  },
];
```

### `components.ModerationContentChunk[][]`

```typescript
const value: components.ModerationContentChunk[][] = [
  [
    {
      imageUrl: "https://lovable-repeat.org/",
    },
  ],
  [],
];
```

