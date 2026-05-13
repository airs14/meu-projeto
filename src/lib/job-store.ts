import fs from "node:fs/promises";
import path from "node:path";
import { Job } from "./types";

const dbPath = path.join(process.cwd(), "src/data/jobs.json");

export async function getJobs(): Promise<Job[]> {
  const txt = await fs.readFile(dbPath, "utf8");
  return JSON.parse(txt) as Job[];
}

export async function saveJobs(jobs: Job[]) {
  await fs.writeFile(dbPath, JSON.stringify(jobs, null, 2));
}

export async function addJob(job: Job) {
  const jobs = await getJobs();
  jobs.unshift(job);
  await saveJobs(jobs);
  return job;
}

export async function updateJob(id: string, patch: Partial<Job>) {
  const jobs = await getJobs();
  const i = jobs.findIndex((j) => j.id === id);
  if (i < 0) return null;
  jobs[i] = { ...jobs[i], ...patch };
  await saveJobs(jobs);
  return jobs[i];
}
