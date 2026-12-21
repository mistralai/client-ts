# UpdateServiceAccountRequest

## Example Usage

```typescript
import { UpdateServiceAccountRequest } from "@mistralai/mistralai/models/components";

let value: UpdateServiceAccountRequest = {};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `description`                                                                                | *string*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `roleIds`                                                                                    | *string*[]                                                                                   | :heavy_minus_sign:                                                                           | Workspace role UUIDs that become the service account's full set of roles; omit to keep them. |