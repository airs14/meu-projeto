import { NextRequest, NextResponse } from "next/server";
import { addJob, getJobs } from "@/lib/job-store";
import { scoreJob } from "@/lib/scoring";

export async function GET() { return NextResponse.json(await getJobs()); }

export async function POST(req: NextRequest) {
  const body = await req.json();
  const scored = scoreJob(body);
  const job = {
    id: crypto.randomUUID(), createdAt: new Date().toISOString().slice(0,10), status: "New", cvVersion: "Product",
    topEvidence: [], missingRequirements: [], risks: [], tailoredSummary: "", coverLetter: "", recruiterMessage: "", interviewPrep: "",
    ...body, ...scored,
  };
  const created = await addJob(job as never);
  return NextResponse.json(created, { status: 201 });
}
