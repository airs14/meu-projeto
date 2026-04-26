# Data Model (Mock)

## Core entities
- `Client`
- `TenantConfig`
- `AccessProfile`
- `FlowStatus`
- `ManualTask`
- `RecommendedAction`

## Notes
- This project uses mock in-memory data only.
- No live Graph, Dynamics, or Entra integrations are implemented.
- The Action Engine derives deterministic recommendations by combining the entities above.
