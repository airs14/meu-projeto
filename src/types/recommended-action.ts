export type ActionPriority = "Critical" | "High" | "Medium" | "Low";

export type ActionCategory =
  | "Intake"
  | "TenantConfig"
  | "AccessProfiles"
  | "ServicePrincipal"
  | "GraphPermissions"
  | "EntraStarter"
  | "ADHybridStarter"
  | "Leaver"
  | "Device"
  | "Logging"
  | "Runbook"
  | "Handover";

export type ActionStatus = "NotStarted" | "InProgress" | "Blocked" | "Done";

export interface RecommendedAction {
  id: string;
  clientId?: string;
  title: string;
  priority: ActionPriority;
  category: ActionCategory;
  why: string;
  prerequisites: string[];
  steps: string[];
  validation: string[];
  expectedOutcome: string;
  fallback: string;
  estimatedEffort: string;
  ownerRole: string;
  status: ActionStatus;
}
