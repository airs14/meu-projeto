"use client";
import { useEffect, useState } from "react";

export default function JobDetail({ params }: { params: Promise<{id:string}> }) {
  const [job,setJob]=useState<any>(null); const [id,setId]=useState('');
  useEffect(()=>{params.then(p=>{setId(p.id); fetch(`/api/jobs/${p.id}`).then(r=>r.json()).then(setJob);});},[params]);
  const analyse=async()=>{const r=await fetch('/api/analyse',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(job)});setJob(await r.json());};
  const setStatus=async(status:string)=>{await fetch(`/api/jobs/${id}`,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({status})});setJob({...job,status});};
  if(!job) return <p>Loading...</p>;
  return <div className="space-y-3"><h2 className="text-2xl font-semibold">{job.title}</h2><div className="card space-y-2"><p>{job.company} • {job.location} • {job.salary}</p><p>Score {job.score} ({job.grade}) - {job.decision}</p>
  <div className="flex flex-wrap gap-2"><button onClick={analyse} className="bg-indigo-600 px-3 py-2 rounded">Analyse Job</button>{["Applied","Follow-up Due","Interview","Rejected"].map(s=><button key={s} onClick={()=>setStatus(s)} className="bg-slate-700 px-3 py-2 rounded">Mark {s}</button>)}</div>
  <p><b>Summary:</b> {job.tailoredSummary}</p><p><b>Cover Letter:</b> {job.coverLetter}</p><p><b>Recruiter Message:</b> {job.recruiterMessage}</p><p><b>Interview Prep:</b> {job.interviewPrep}</p>
  </div></div>;
}
