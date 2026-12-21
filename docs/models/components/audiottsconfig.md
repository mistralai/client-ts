# AudioTTSConfig

## Example Usage

```typescript
import { AudioTTSConfig } from "@mistralai/mistralai/models/components";

let value: AudioTTSConfig = {};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `model`                                                                          | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `voiceId`                                                                        | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `expressiveness`                                                                 | *number*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `phonemeHints`                                                                   | Record<string, [components.IPAPhoneme](../../models/components/ipaphoneme.md)[]> | :heavy_minus_sign:                                                               | N/A                                                                              |