# ListServiceAccountsResponse

## Example Usage

```typescript
import { ListServiceAccountsResponse } from "@mistralai/mistralai/models/components";

let value: ListServiceAccountsResponse = {
  items: [
    {
      id: "3718136d-db57-4cee-a05f-997a5c043649",
      name: "<value>",
      customerId: "1f7786fe-779a-4967-b829-f672b0998eec",
      organizationId: "66f4ca09-559c-431b-9738-dbc986851908",
      workspaceId: "a2b6af01-c66c-4a4b-8b7b-8d5ac28ea7bb",
      description: "once off qua outdo cake scarcely cleave once brr",
      kind: "service",
      createdAt: new Date("2025-10-31T21:40:29.685Z"),
      updatedAt: new Date("2026-01-12T19:44:42.667Z"),
      deletedAt: null,
      suspendedAt: new Date("2025-03-12T22:04:43.361Z"),
      ownerId: "ab304d0e-ab3a-4aa9-ba4a-83fe5b360b69",
      ownerType: "service_account",
    },
  ],
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `items`                                                                  | [components.ServiceAccount](../../models/components/serviceaccount.md)[] | :heavy_check_mark:                                                       | N/A                                                                      |