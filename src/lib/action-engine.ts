import { RecommendedAction } from "../types/recommended-action";
import { AccessProfile, Client, FlowStatus, ManualTask, TenantConfig } from "./mock-data";

function buildAction(action: RecommendedAction): RecommendedAction {
  return action;
}

function isAdDetailsMissing(tenantConfig?: TenantConfig): boolean {
  if (!tenantConfig || tenantConfig.clientTier !== "ADHybrid") return false;

  return (
    !tenantConfig.adDomainFqdn ||
    !tenantConfig.defaultOuPath ||
    !tenantConfig.namingConvention ||
    !tenantConfig.upnSuffix ||
    !tenantConfig.requiredAdGroupsMapped ||
    !tenantConfig.entraConnectServer ||
    tenantConfig.hybridWorkerAvailable === "Unknown"
  );
}

/**
 * Action rule registry.
 * Add new rules as functions and append them to this list to keep behavior deterministic and easy to extend.
 */
const ruleOrder = [
  "missingStructuredIntake",
  "missingTenantConfig",
  "missingAccessProfiles",
  "highVolumeNotWaveOne",
  "entraOnlyReadyPilot",
  "adHybridMissingDetails",
  "adHybridReadyPilot",
  "leaverFlowMissing",
  "deviceSetupUnclear",
  "missingRunbook",
] as const;

export function generateRecommendedActions(
  client: Client,
  tenantConfig: TenantConfig | undefined,
  accessProfiles: AccessProfile[],
  flows: FlowStatus,
  manualTasks: ManualTask[]
): RecommendedAction[] {
  const actions: RecommendedAction[] = [];

  for (const rule of ruleOrder) {
    switch (rule) {
      case "missingStructuredIntake": {
        if (flows.intakeMode === "EmailText") {
          actions.push(
            buildAction({
              id: `${client.id}-rule-1`,
              clientId: client.id,
              title: "Convert request intake into structured Dynamics fields",
              priority: "Critical",
              category: "Intake",
              why: "Parsing email text is fragile and breaks when templates change.",
              prerequisites: ["Current intake flow exists", "Dynamics Case schema can be extended"],
              steps: [
                "Identify all fields currently sent by the form.",
                "Create matching fields on Dynamics Case.",
                "Map each form answer into a dedicated field.",
                "Keep email body only for readability.",
                "Add ReadyForAutomation flag.",
                "Test with one Starter and one Leaver request.",
              ],
              validation: [
                "New cases include RequestType, Client and date fields as structured columns.",
                "Automation no longer parses email body.",
              ],
              expectedOutcome: "Stable intake payloads usable by automation flows.",
              fallback:
                "If mapping cannot be completed, keep parser and create ManualTask to define missing schema fields.",
              estimatedEffort: "0.5-1 day",
              ownerRole: "Automation Engineer",
              status: "NotStarted",
            })
          );
        }
        break;
      }
      case "missingTenantConfig": {
        if (!tenantConfig) {
          actions.push(
            buildAction({
              id: `${client.id}-rule-2`,
              clientId: client.id,
              title: "Create TenantConfig for this client",
              priority: "Critical",
              category: "TenantConfig",
              why: "Automation cannot safely run without tenant metadata and tier settings.",
              prerequisites: [
                "Client exists in Dynamics",
                "Tenant ID is known",
                "Primary domain is known",
                "Client tier is confirmed",
              ],
              steps: [
                "Create TenantConfig row for the client.",
                "Add TenantId, PrimaryDomain and ClientTier.",
                "Add usage location and default license.",
                "If AD Hybrid, fill AD domain, OU path and Entra Connect server.",
                "Mark as Draft, validate, then mark Ready.",
              ],
              validation: [
                "TenantConfig exists.",
                "ClientTier is set.",
                "AD fields are complete for hybrid clients.",
              ],
              expectedOutcome: "Client becomes eligible for readiness scoring.",
              fallback: "Create ManualTask for missing metadata and keep automation disabled.",
              estimatedEffort: "1-2 hours",
              ownerRole: "Identity Engineer",
              status: "NotStarted",
            })
          );
        }
        break;
      }
      case "missingAccessProfiles": {
        if (accessProfiles.length === 0) {
          actions.push(
            buildAction({
              id: `${client.id}-rule-3`,
              clientId: client.id,
              title: "Create minimum AccessProfiles",
              priority: "High",
              category: "AccessProfiles",
              why: "Starter automation needs deterministic group and license mapping.",
              prerequisites: ["Recent starter ticket samples available"],
              steps: [
                "Review the last 5 Starter tickets.",
                "Create a Standard User profile.",
                "Add Entra groups and license SKU.",
                "Add AD groups when client is hybrid.",
                "Test with a sandbox user.",
              ],
              validation: [
                "At least one AccessProfile exists.",
                "License and group mapping fields are populated.",
              ],
              expectedOutcome: "Starter flows can pick a profile without manual mapping.",
              fallback: "Create ManualTask requesting department-to-profile mapping.",
              estimatedEffort: "2-4 hours",
              ownerRole: "Service Desk + IAM",
              status: "NotStarted",
            })
          );
        }
        break;
      }
      case "highVolumeNotWaveOne": {
        if (client.volumeTier === "High" && client.wave !== 1) {
          actions.push(
            buildAction({
              id: `${client.id}-rule-4`,
              clientId: client.id,
              title: "Move this client to Wave 1",
              priority: "High",
              category: "Handover",
              why: "High-volume clients provide the largest manual-work reduction.",
              prerequisites: ["Volume analysis confirmed"],
              steps: [
                "Confirm high starter/leaver volume.",
                "Set VolumeTier to High.",
                "Set Wave to 1.",
                "Add client to weekly rollout plan.",
              ],
              validation: ["Client appears in Wave 1 list.", "Dashboard highlights as high priority."],
              expectedOutcome: "Implementation effort is focused where ROI is highest.",
              fallback: "If wave cannot change now, add explicit rationale in ManualTask backlog.",
              estimatedEffort: "30 minutes",
              ownerRole: "Program Lead",
              status: "InProgress",
            })
          );
        }
        break;
      }
      case "entraOnlyReadyPilot": {
        if (
          client.clientTier === "EntraOnly" &&
          tenantConfig?.status === "Ready" &&
          accessProfiles.length > 0 &&
          flows.servicePrincipalReady
        ) {
          actions.push(
            buildAction({
              id: `${client.id}-rule-5`,
              clientId: client.id,
              title: "Run Entra-only Starter pilot",
              priority: "Critical",
              category: "EntraStarter",
              why: "Client prerequisites are satisfied and pilot can validate end-to-end flow.",
              prerequisites: ["Sandbox starter case", "Service principal ready", "AccessProfiles ready"],
              steps: [
                "Create sandbox starter request.",
                "Trigger Starter flow manually.",
                "Validate user creation, license and groups.",
                "Generate TAP and update Dynamics case.",
                "Confirm provisioning log success.",
              ],
              validation: [
                "User exists in Entra ID.",
                "License and groups assigned.",
                "ProvisioningLog has success entries.",
              ],
              expectedOutcome: "Starter automation is validated for controlled production rollout.",
              fallback: "If flow fails, revert to manual starter and log blocking step.",
              estimatedEffort: "1-2 hours",
              ownerRole: "Automation Engineer",
              status: "NotStarted",
            })
          );
        }
        break;
      }
      case "adHybridMissingDetails": {
        if (client.clientTier === "ADHybrid" && isAdDetailsMissing(tenantConfig)) {
          actions.push(
            buildAction({
              id: `${client.id}-rule-6`,
              clientId: client.id,
              title: "Complete AD Hybrid automation details",
              priority: "Critical",
              category: "ADHybridStarter",
              why: "Hybrid automation cannot create users safely without AD domain and OU details.",
              prerequisites: ["AD admin contact", "Hybrid architecture baseline"],
              steps: [
                "Confirm AD domain FQDN and default OU.",
                "Confirm naming convention and UPN suffix.",
                "Confirm required AD groups and Entra Connect server.",
                "Confirm Hybrid Worker availability.",
                "Document fallback manual process.",
              ],
              validation: ["AD domain and OU path present.", "Hybrid Worker status is known."],
              expectedOutcome: "Hybrid starter pilot becomes safely executable.",
              fallback: "Keep hybrid provisioning manual and track missing fields in ManualTask.",
              estimatedEffort: "2-3 hours",
              ownerRole: "AD Engineer",
              status: "Blocked",
            })
          );
        }
        break;
      }
      case "adHybridReadyPilot": {
        if (
          client.clientTier === "ADHybrid" &&
          tenantConfig?.status === "Ready" &&
          !isAdDetailsMissing(tenantConfig) &&
          accessProfiles.length > 0
        ) {
          actions.push(
            buildAction({
              id: `${client.id}-rule-7`,
              clientId: client.id,
              title: "Run AD Hybrid Starter pilot",
              priority: "Critical",
              category: "ADHybridStarter",
              why: "Hybrid prerequisites are complete and pilot can validate AD + Entra chain.",
              prerequisites: ["Sandbox case", "AD runbook available", "AccessProfiles ready"],
              steps: [
                "Trigger starter flow.",
                "Run AD user creation runbook.",
                "Create user in target OU and add AD groups.",
                "Trigger Entra Connect delta sync.",
                "Assign license and update Dynamics/logs.",
              ],
              validation: [
                "AD user exists and syncs to Entra.",
                "License and groups are correct.",
                "Case/log updated.",
              ],
              expectedOutcome: "Hybrid onboarding flow is ready for controlled rollout.",
              fallback: "If sync or runbook fails, follow documented manual fallback process.",
              estimatedEffort: "2-4 hours",
              ownerRole: "AD + Automation Engineer",
              status: "NotStarted",
            })
          );
        }
        break;
      }
      case "leaverFlowMissing": {
        if (flows.leaverStatus !== "Production") {
          actions.push(
            buildAction({
              id: `${client.id}-rule-8`,
              clientId: client.id,
              title: "Build or test Leaver Flow",
              priority: "High",
              category: "Leaver",
              why: "Leaver automation reduces security exposure and is usually quick to standardize.",
              prerequisites: ["Approved leaver case schema", "Mailbox policy decision"],
              steps: [
                "Add approved-case trigger.",
                "Implement block sign-in and revoke sessions.",
                "Handle password reset, mailbox conversion and group removal.",
                "Disable AD user when hybrid.",
                "Update Dynamics and provisioning logs.",
              ],
              validation: [
                "Test leaver account blocked.",
                "Sessions revoked and groups removed.",
                "Ticket updated.",
              ],
              expectedOutcome: "Leaver lifecycle is consistent and auditable.",
              fallback: "If automation step fails, execute manual offboarding checklist.",
              estimatedEffort: "0.5-1 day",
              ownerRole: "Security + Automation",
              status: "InProgress",
            })
          );
        }
        break;
      }
      case "deviceSetupUnclear": {
        if (client.deviceSetupMode === "Sometimes") {
          actions.push(
            buildAction({
              id: `${client.id}-rule-9`,
              clientId: client.id,
              title: "Define device decision branch",
              priority: "Medium",
              category: "Device",
              why: "Device branching must be explicit to avoid incorrect provisioning paths.",
              prerequisites: ["Device policy owner assigned"],
              steps: [
                "Add DeviceRequired, DeviceType and NewOrExistingDevice fields.",
                "Add AutopilotEnabled flag to TenantConfig.",
                "Create device-provisioning child flow.",
                "Create ManualTask when automation is unavailable.",
              ],
              validation: [
                "Starter flow runs device step only when DeviceRequired=true.",
                "ManualTask created for non-automatable scenarios.",
              ],
              expectedOutcome: "Device provisioning behavior becomes predictable and supportable.",
              fallback: "Fallback to manual device checklist and capture reason.",
              estimatedEffort: "2-3 hours",
              ownerRole: "Endpoint Engineer",
              status: "NotStarted",
            })
          );
        }
        break;
      }
      case "missingRunbook": {
        if (!client.hasRunbook) {
          actions.push(
            buildAction({
              id: `${client.id}-rule-10`,
              clientId: client.id,
              title: "Create client runbook",
              priority: "Medium",
              category: "Runbook",
              why: "Handover is unsafe without documented fallback and exceptions.",
              prerequisites: ["Runbook template available", "Service owner available for review"],
              steps: [
                "Create runbook from template.",
                "Add starter and leaver processes.",
                "Document exceptions and fallback steps.",
                "Add escalation contacts and mark complete after review.",
              ],
              validation: ["Runbook exists.", "Exceptions and fallback documented."],
              expectedOutcome: "Operational handover is repeatable across engineers.",
              fallback: "If review is delayed, publish draft and link open decisions as ManualTasks.",
              estimatedEffort: "1-2 hours",
              ownerRole: "Implementation Engineer",
              status: manualTasks.some((task) => task.status === "Blocked") ? "Blocked" : "NotStarted",
            })
          );
        }
        break;
      }
    }
  }

  return actions;
}
