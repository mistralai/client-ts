# DeleteDocumentsByFilterRequestFilter

Documents with at least one chunk matching this filter are deleted, every chunk included. Every `and` and `or` in it must hold at least one condition.


## Supported Types

### `components.And`

```typescript
const value: components.And = {
  type: "and",
  matches: [],
};
```

### `components.Contains`

```typescript
const value: components.Contains = {
  type: "contains",
  field: "<value>",
  values: [
    8326.99,
  ],
  mode: "any",
};
```

### `components.Equal`

```typescript
const value: components.Equal = {
  type: "equal",
  field: "<value>",
  value: "<value>",
};
```

### `components.In`

```typescript
const value: components.In = {
  type: "in",
  field: "<value>",
  values: [
    new Date("2025-01-20T03:48:06.281Z"),
  ],
};
```

### `components.Not`

```typescript
const value: components.Not = {
  type: "not",
  match: {
    type: "and",
    matches: [],
  },
};
```

### `components.Or`

```typescript
const value: components.Or = {
  type: "or",
  matches: [
    {
      type: "contains",
      field: "<value>",
      values: [],
      mode: "any",
    },
  ],
};
```

### `components.Range`

```typescript
const value: components.Range = {
  type: "range",
  field: "<value>",
};
```

