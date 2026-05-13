import Link from "next/link";
import { getJobs } from "@/lib/job-store";

export default async function Dashboard() {
  const jobs = await getJobs();
  const avg = Math.round(jobs.reduce((a,b)=>a+b.score,0)/Math.max(1,jobs.length));
  const count=(s:string)=>jobs.filter(j=>j.status===s).length;
  return <div className="space-y-4"><h2 className="text-2xl font-semibold">Dashboard</h2>
    <div className="grid md:grid-cols-4 gap-3">{[
      ["Total jobs", jobs.length],["Apply Today", count("Apply Today")],["Applied", count("Applied")],["Follow-up Due",count("Follow-up Due")],["Interviews",count("Interview")],["Rejected",count("Rejected")],["Average score",avg]
    ].map(([k,v])=><div key={String(k)} className="card"><p className="text-slate-400">{k}</p><p className="text-2xl font-bold">{v}</p></div>)}</div>
    <Link className="underline" href="/inbox">Go to Job Inbox</Link>
  </div>;
}
