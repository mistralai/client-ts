# DeploymentArchiveUploadResponse

An empty archive, and where to upload the tarball a managed deployment then builds from.

## Example Usage

```typescript
import { DeploymentArchiveUploadResponse } from "@mistralai/mistralai/models/components";

let value: DeploymentArchiveUploadResponse = {
  archiveId: "d1f2b1e5-c562-4196-883b-db9ea6067c55",
  uploadUrl: "https://uncomfortable-conservation.info",
  uploadHeaders: {
    "key": "<value>",
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `archiveId`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | Pass it as the spec's `archive_id` once the upload has finished.               |
| `uploadUrl`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | A signed URL to PUT the tarball to. It grants write access, so keep it secret. |
| `uploadHeaders`                                                                | Record<string, *string*>                                                       | :heavy_check_mark:                                                             | Headers the PUT must send for the signed URL to accept it.                     |