import { NextRequest, NextResponse } from "next/server";
import { getJobs, updateJob } from "@/lib/job-store";

export async function GET(_: NextRequest, { params }: { params: Promise<{id:string}> }) {
  const {id}=await params; const jobs = await getJobs(); return NextResponse.json(jobs.find(j=>j.id===id));
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{id:string}> }) {
  const {id}=await params; const body = await req.json(); const updated = await updateJob(id, body); return NextResponse.json(updated);
}
