# Flora Career Ops MVP

Human-in-the-loop visual job search dashboard. No auto-submission or spam automation.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

## Features
- Dashboard metrics
- Job Inbox with manual add form
- Job details + Analyse Job button (local scoring engine)
- Application content placeholders
- Pipeline kanban
- Local JSON storage in `src/data/jobs.json`
- AI provider abstraction for future OpenAI integration (`src/lib/ai.ts`)

## Privacy
- Keep personal data local only.
- Do not commit CVs, phone numbers, email addresses, or private documents.
