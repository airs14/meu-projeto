# Action Engine

## Purpose
The Action Engine decides what the engineer should do next for each client and explains the exact action.
It should not only show status. It should generate clear operational guidance.

## Inputs
The Action Engine uses:
- Client tier
- Volume tier
- Wave
- TenantConfig status
- AccessProfile status
- Service Principal status
- Graph permissions status
- AD Hybrid requirements
- Device setup mode
- Starter readiness
- Leaver readiness
- Existing blockers
- Manual tasks
- Flow implementation status

## Output
For each client, the Action Engine returns a list of recommended actions.
Each action contains:
- title
- priority
- category
- why
- prerequisites
- steps
- validation
- expectedOutcome
- fallback
- estimatedEffort
- ownerRole
- status

## Action categories
- Intake
- TenantConfig
- AccessProfiles
- ServicePrincipal
- GraphPermissions
- EntraStarter
- ADHybridStarter
- Leaver
- Device
- Logging
- Runbook
- Handover

## Priority levels
- Critical
- High
- Medium
- Low

## Example Action
Title:Create TenantConfig for this client
Why:The automation cannot safely run without knowing the tenant ID, domain, client tier, default licence, and whether the client is Entra-only or AD Hybrid.
Prerequisites:
- Client exists in Dynamics
- Tenant ID is known
- Primary domain is known
- Client tier is confirmed
Steps:
1. Open TenantConfig.
2. Create a new row for the client.
3. Add ClientId, ClientName, TenantId, PrimaryDomain, ClientTier.
4. Add default usage location.
5. Add default license SKU if known.
6. If the client is AD Hybrid, add AD domain FQDN, default OU path, and Entra Connect server.
7. Set AutomationEnabled to false until validation is complete.
8. Save the record.
Validation:
- TenantConfig row exists.
- ClientTier is not empty.
- TenantId is valid.
- AD fields are complete if the client is AD Hybrid.
Expected outcome:
The client becomes eligible for automation readiness scoring.
Fallback:
If some values are missing, create a ManualTask with the missing information and keep AutomationEnabled as false.
