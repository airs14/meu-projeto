import { NextRequest, NextResponse } from "next/server";
import { scoreJob } from "@/lib/scoring";
import { updateJob } from "@/lib/job-store";

export async function POST(req: NextRequest) {
  const { id, title, location, salary, sourceUrl } = await req.json();
  const scored = scoreJob({ title, location, salary, sourceUrl });
  const updated = await updateJob(id, {
    ...scored,
    topEvidence: ["AI SaaS product development", "Operations & transformation delivery"],
    missingRequirements: ["Specific niche domain experience"],
    risks: ["Market competition", "Potential salary band mismatch"],
    tailoredSummary: "Product & Operations leader with proven AI-enabled delivery.",
    coverLetter: "Tailored cover letter draft generated locally.",
    recruiterMessage: "Hi, I’m interested in this role and can share relevant delivery outcomes.",
    interviewPrep: "Prepare STAR examples for roadmap, supplier management, and transformation delivery."
  });
  return NextResponse.json(updated);
}
