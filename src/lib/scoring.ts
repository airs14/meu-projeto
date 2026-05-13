import { Job } from "./types";

const penaltyKeywords = [/sales/i,/admin/i,/junior/i,/developer|engineer|coding/i,/construction/i,/visa sponsorship/i];

export function scoreJob(job: Pick<Job,"title"|"location"|"salary"|"sourceUrl">) {
  const base = { cv: 82, relevance: 80, seniority: 78, freshness: 75, location: 85, competition: 70, salary: 70 };
  let score = Object.values(base).reduce((a,b)=>a+b,0)/7;
  for (const p of penaltyKeywords) if (p.test(job.title)) score -= 18;
  if (/remote|hybrid|london|uk/i.test(job.location)) score += 4;
  if (job.salary && /£(8|9|1\d{2})/.test(job.salary)) score += 3;
  score = Math.max(0, Math.min(100, Math.round(score)));
  const grade = score>=85?"A":score>=75?"B":score>=60?"C":score>=50?"D":"F";
  const decision = score>=85?"Apply Today":score>=75?"Apply":score>=60?"Maybe":"Skip";
  return { score, grade, decision };
}
