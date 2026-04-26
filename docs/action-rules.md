# Action Rules

## Rule 1 — Missing structured intake
If request data still arrives only as email text:
Recommend action:
"Convert request intake into structured Dynamics fields."
Why:
Parsing email text is fragile and will break when the form or email template changes.
Steps:
1. Identify all fields currently sent by the form.
2. Create matching fields on the Dynamics Case table.
3. Update the existing Power Automate intake flow.
4. Map each form answer into a Dynamics field.
5. Keep the email body for human readability only.
6. Add a ReadyForAutomation flag.
7. Test with one Starter and one Leaver request.
Validation:
- A new Case has RequestType, Client, StartDate/LeaveDate, Name, Department, Manager, DeviceRequired, and ApprovalStatus populated as fields.
- The automation flow does not need to parse email body.

## Rule 2 — Missing TenantConfig
If a client has no TenantConfig:
Recommend action:
"Create TenantConfig for this client."
Why:
The automation needs tenant ID, primary domain, client tier, default license, and hybrid AD details before it can safely run.
Steps:
1. Open the client record.
2. Confirm Tenant ID.
3. Confirm primary domain.
4. Confirm Client Tier.
5. Add default usage location.
6. Add default license SKU if known.
7. If AD Hybrid, add AD domain, OU path, and Entra Connect server.
8. Mark TenantConfig as Draft.
9. Validate values.
10. Mark TenantConfig as Ready.
Validation:
- TenantConfig exists.
- ClientTier is set.
- Required AD fields exist for AD Hybrid clients.

## Rule 3 — Missing AccessProfiles
If a client has no AccessProfiles:
Recommend action:
"Create minimum AccessProfiles."
Why:
Starter automation needs to know which groups, licenses, apps, mailboxes, and device requirements apply to each type of user.
Steps:
1. Review the last 5 Starter tickets for this client.
2. Identify repeated roles or departments.
3. Create at least one Standard User profile.
4. Add Entra groups.
5. Add AD groups if the client is AD Hybrid.
6. Add license SKU.
7. Add shared mailboxes or distribution lists if common.
8. Add required apps if known.
9. Mark profile as Draft.
10. Test profile with a sandbox user.
Validation:
- At least one AccessProfile exists.
- Profile has license and group information.
- Hybrid clients include AD group mapping if required.

## Rule 4 — High volume client not in Wave 1
If a client is high volume and not in Wave 1:
Recommend action:
"Move this client to Wave 1."
Why:
High-volume clients generate most of the workload, so automating them first gives the largest reduction in manual work.
Steps:
1. Confirm the client is responsible for frequent Starter/Leaver tickets.
2. Set VolumeTier to High.
3. Set Wave to 1.
4. Add the client to the weekly rollout plan.
5. Prioritize TenantConfig and AccessProfiles for this client.
Validation:
- Client appears in Wave 1.
- Client appears on the dashboard high-priority list.

## Rule 5 — Entra-only client ready for Starter pilot
If:
- ClientTier = EntraOnly
- TenantConfig is ready
- AccessProfiles exist
- Service Principal is ready
Then recommend:
"Run Entra-only Starter pilot."
Steps:
1. Create a sandbox Starter request.
2. Trigger the Starter Flow manually.
3. Create Entra user.
4. Set usage location.
5. Assign license.
6. Add groups.
7. Generate Temporary Access Pass.
8. Update Dynamics Case.
9. Write ProvisioningLog.
10. Confirm user can sign in.
Validation:
- User exists in Entra ID.
- License assigned.
- Groups assigned.
- TAP generated.
- Dynamics Case updated.
- ProvisioningLog has success entries.

## Rule 6 — AD Hybrid client missing AD automation details
If ClientTier = ADHybrid and AD details are missing:
Recommend:
"Complete AD Hybrid automation details."
Steps:
1. Confirm AD domain FQDN.
2. Confirm default OU path.
3. Confirm naming convention.
4. Confirm UPN suffix.
5. Confirm required AD groups.
6. Confirm Entra Connect server.
7. Confirm whether Azure Automation Hybrid Worker is available.
8. Document fallback manual process.
Validation:
- AD domain is present.
- OU path is present.
- Required AD groups are mapped.
- Hybrid Worker status is known.

## Rule 7 — AD Hybrid client ready for Starter pilot
If:
- ClientTier = ADHybrid
- TenantConfig is ready
- AD details exist
- AccessProfiles exist
Then recommend:
"Run AD Hybrid Starter pilot."
Steps:
1. Create sandbox Starter request.
2. Trigger Starter Flow.
3. Run AD user creation runbook.
4. Create AD user in correct OU.
5. Add AD groups.
6. Trigger Entra Connect delta sync.
7. Wait for user to appear in Entra ID.
8. Assign license.
9. Apply Entra groups if needed.
10. Update Dynamics.
11. Write ProvisioningLog.
Validation:
- AD user exists.
- User appears in Entra ID.
- Groups are correct.
- License is assigned.
- Case is updated.
- Log is complete.

## Rule 8 — Leaver flow missing
If Leaver automation status is not Production:
Recommend:
"Build or test Leaver Flow."
Why:
Leaver automation reduces security risk and is more standardised than Starter automation.
Steps:
1. Build flow trigger for approved Leaver cases.
2. Add scheduled check for future leave dates.
3. Block sign-in.
4. Revoke sessions.
5. Reset password.
6. Convert mailbox to shared if required.
7. Remove groups.
8. Remove or schedule license removal.
9. Disable AD user if hybrid.
10. Update Dynamics.
11. Write ProvisioningLog.
Validation:
- Test user is blocked.
- Sessions revoked.
- Mailbox action completed.
- Groups removed.
- License handling completed.
- Ticket updated.

## Rule 9 — Device setup unclear
If DeviceSetupMode = Sometimes:
Recommend:
"Define device decision branch."
Steps:
1. Add DeviceRequired field to Dynamics Case.
2. Add DeviceType field.
3. Add NewOrExistingDevice field.
4. Add AutopilotEnabled to TenantConfig.
5. Create DeviceProvisioning child flow.
6. If Autopilot is ready, assign profile.
7. If not ready, create ManualTask.
Validation:
- Starter Flow only calls device step when DeviceRequired = true.
- ManualTask is created when automation is not possible.

## Rule 10 — Missing runbook
If client has no runbook:
Recommend:
"Create client runbook."
Steps:
1. Create runbook from template.
2. Add client metadata.
3. Add Starter process.
4. Add Leaver process.
5. Add known exceptions.
6. Add manual fallback steps.
7. Add escalation contact.
8. Mark as Draft.
9. Review with engineer receiving handover.
10. Mark as Complete.
Validation:
- Runbook exists.
- Known exceptions are documented.
- Manual fallback is documented.
