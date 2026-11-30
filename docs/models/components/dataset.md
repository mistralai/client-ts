# Dataset

## Example Usage

```typescript
import { Dataset } from "@mistralai/mistralai/models/components";

let value: Dataset = {
  id: "c9b01052-9db6-43f6-90ab-e3cddebf25ac",
  createdAt: new Date("2024-12-21T08:05:24.660Z"),
  updatedAt: new Date("2024-03-18T16:58:39.278Z"),
  deletedAt: new Date("2024-02-21T08:04:28.825Z"),
  name: "<value>",
  slug: "<value>",
  description: "reboot next drat observe woot armoire taut",
  ownerId: "33e3e0dc-abc0-4b8b-8d8e-712988ff596f",
  workspaceId: "f028946f-501c-4660-90a6-270805189b6c",
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `id`                                                                                          | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `updatedAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `deletedAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `name`                                                                                        | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `slug`                                                                                        | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `description`                                                                                 | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `ownerId`                                                                                     | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `ownerType`                                                                                   | [components.PrincipalType](../../models/components/principaltype.md)                          | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `workspaceId`                                                                                 | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `metadata`                                                                                    | Record<string, *any*>                                                                         | :heavy_minus_sign:                                                                            | N/A                                                                                           |