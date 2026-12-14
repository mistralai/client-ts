# UnprocessableEntity

A malformed request, answered with a list of errors, or a name, schema or config the index refuses, answered with a text detail


## Supported Types

### `errors.HTTPValidationError`

```typescript
const value: errors.HTTPValidationError = {};
```

### `errors.IndexRefusedResponseError`

```typescript
const value: errors.IndexRefusedResponseError = {
  detail: "<value>",
};
```

