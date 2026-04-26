import { RecommendedAction } from "../types/recommended-action";
import { generateRecommendedActions } from "./action-engine";

export type ClientTier = "EntraOnly" | "ADHybrid";
export type VolumeTier = "Low" | "Medium" | "High";

export interface Client {
  id: string;
  name: string;
  clientTier: ClientTier;
  volumeTier: VolumeTier;
  wave: number;
  hasRunbook: boolean;
  deviceSetupMode: "Always" | "Never" | "Sometimes";
}

export interface TenantConfig {
  clientId: string;
  status: "Draft" | "Ready";
  clientTier: ClientTier;
  tenantId: string;
  primaryDomain: string;
  adDomainFqdn?: string;
  defaultOuPath?: string;
  namingConvention?: string;
  upnSuffix?: string;
  requiredAdGroupsMapped?: boolean;
  entraConnectServer?: string;
  hybridWorkerAvailable?: "Yes" | "No" | "Unknown";
}

export interface AccessProfile {
  id: string;
  clientId: string;
  name: string;
  licenseSku: string;
}

export interface FlowStatus {
  clientId: string;
  intakeMode: "EmailText" | "Structured";
  servicePrincipalReady: boolean;
  leaverStatus: "NotStarted" | "Pilot" | "Production";
}

export interface ManualTask {
  id: string;
  clientId: string;
  title: string;
  status: "Open" | "Blocked" | "Done";
}

export const clients: Client[] = [
  {
    id: "c-abc",
    name: "ABC Ltd",
    clientTier: "ADHybrid",
    volumeTier: "High",
    wave: 2,
    hasRunbook: false,
    deviceSetupMode: "Sometimes",
  },
  {
    id: "c-nova",
    name: "Nova Legal",
    clientTier: "EntraOnly",
    volumeTier: "Medium",
    wave: 1,
    hasRunbook: true,
    deviceSetupMode: "Never",
  },
];

export const tenantConfigs: TenantConfig[] = [
  {
    clientId: "c-abc",
    status: "Ready",
    clientTier: "ADHybrid",
    tenantId: "1111-2222",
    primaryDomain: "abc.example.com",
    adDomainFqdn: "corp.abc.local",
    requiredAdGroupsMapped: false,
    hybridWorkerAvailable: "Unknown",
  },
  {
    clientId: "c-nova",
    status: "Ready",
    clientTier: "EntraOnly",
    tenantId: "3333-4444",
    primaryDomain: "nova.example.com",
  },
];

export const accessProfiles: AccessProfile[] = [
  {
    id: "ap-nova-standard",
    clientId: "c-nova",
    name: "Standard User",
    licenseSku: "M365_BUSINESS_PREMIUM",
  },
];

export const flowStatuses: FlowStatus[] = [
  {
    clientId: "c-abc",
    intakeMode: "EmailText",
    servicePrincipalReady: false,
    leaverStatus: "Pilot",
  },
  {
    clientId: "c-nova",
    intakeMode: "Structured",
    servicePrincipalReady: true,
    leaverStatus: "Production",
  },
];

export const manualTasks: ManualTask[] = [
  {
    id: "mt-1",
    clientId: "c-abc",
    title: "Confirm default OU with customer AD admin",
    status: "Blocked",
  },
];

export function getRecommendedActionsForClient(clientId: string): RecommendedAction[] {
  const client = clients.find((item) => item.id === clientId);
  if (!client) return [];

  const tenantConfig = tenantConfigs.find((item) => item.clientId === client.id);
  const profiles = accessProfiles.filter((item) => item.clientId === client.id);
  const flows = flowStatuses.find((item) => item.clientId === client.id);
  const tasks = manualTasks.filter((item) => item.clientId === client.id);

  if (!flows) return [];

  return generateRecommendedActions(client, tenantConfig, profiles, flows, tasks);
}

export function getAllRecommendedActions(): RecommendedAction[] {
  return clients.flatMap((client) => getRecommendedActionsForClient(client.id));
}
