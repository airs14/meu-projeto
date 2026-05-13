"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Job = any;
export default function Inbox() {
  const [jobs,setJobs]=useState<Job[]>([]);
  const [form,setForm]=useState({title:"",company:"",location:"",salary:"",sourceUrl:"",roleCategory:"Product"});
  const load=()=>fetch('/api/jobs').then(r=>r.json()).then(setJobs); useEffect(()=>{load();},[]);
  const submit=async()=>{await fetch('/api/jobs',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(form)});setForm({title:'',company:'',location:'',salary:'',sourceUrl:'',roleCategory:'Product'});load();};
  return <div className="space-y-4"><h2 className="text-2xl font-semibold">Job Inbox</h2>
    <div className="card grid md:grid-cols-3 gap-2">{Object.keys(form).map((k)=><input key={k} className="bg-slate-800 p-2 rounded" placeholder={k} value={(form as any)[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>)}<button onClick={submit} className="bg-indigo-600 rounded p-2">Add Job Manually</button></div>
    <div className="grid md:grid-cols-2 gap-3">{jobs.map(j=><div key={j.id} className="card"><div className="flex justify-between"><h3 className="font-semibold">{j.title}</h3><span>{j.score}</span></div><p>{j.company} • {j.location}</p><p className="text-sm text-slate-400">{j.decision} • {j.status}</p><Link className="underline" href={`/jobs/${j.id}`}>View Details</Link></div>)}</div>
  </div>;
}
