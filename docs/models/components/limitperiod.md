# LimitPeriod

The unit of a limit's window, in UTC: the window is period_count of them (six hours are hour×6, a quarter
month×3).

## Example Usage

```typescript
import { LimitPeriod } from "@mistralai/mistralai/models/components";

let value: LimitPeriod = "year";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"minute" | "hour" | "day" | "week" | "month" | "year" | "none" | Unrecognized<string>
```