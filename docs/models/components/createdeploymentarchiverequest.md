# CreateDeploymentArchiveRequest

The size of the gzipped tar a managed deployment will build from.

## Example Usage

```typescript
import { CreateDeploymentArchiveRequest } from "@mistralai/mistralai/models/components";

let value: CreateDeploymentArchiveRequest = {
  size: 798549,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `size`                                                                                       | *number*                                                                                     | :heavy_check_mark:                                                                           | Size of the gzipped tar in bytes, at most 256 MiB. The upload URL accepts exactly this size. |