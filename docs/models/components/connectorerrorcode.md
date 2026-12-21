# ConnectorErrorCode

## Example Usage

```typescript
import { ConnectorErrorCode } from "@mistralai/mistralai/models/components";

let value: ConnectorErrorCode = "custom_connectors_disabled";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"connectors_count_limit_reached" | "credentials_rejected" | "oauth_client_registration_failed" | "server_unreachable" | "custom_connectors_disabled" | "connector_in_another_workspace" | "connection_in_another_workspace" | "shared_connector_urls_locked" | "service_account_share_not_supported" | "shared_credentials_ambiguous" | Unrecognized<string>
```