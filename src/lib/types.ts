export type JobStatus = "New"|"Reviewed"|"Apply Today"|"Applied"|"Follow-up Due"|"Interview"|"Rejected"|"Offer";
export type RoleCategory = "Product"|"Operations"|"Project Manager"|"Capability";

export interface Job {
  id: string; title: string; company: string; location: string; salary?: string; sourceUrl: string;
  roleCategory: RoleCategory; status: JobStatus; createdAt: string; score: number; grade: "A"|"B"|"C"|"D"|"F";
  decision: "Apply Today"|"Apply"|"Maybe"|"Skip";
  cvVersion: RoleCategory;
  topEvidence: string[]; missingRequirements: string[]; risks: string[];
  tailoredSummary: string; coverLetter: string; recruiterMessage: string; interviewPrep: string;
}
