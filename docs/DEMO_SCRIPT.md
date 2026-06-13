# HaqAI Demo Script for Judges

**Duration:** 5-7 minutes

## Opening (30 seconds)

> "HaqAI is an AI-powered citizen rights assistant for Pakistan. Millions of Pakistanis don't know their rights, don't know where to complain, and accept unfair treatment. HaqAI fixes this — in simple language anyone can understand."

Navigate to: **http://localhost:3000**

## 1. Landing Page (30 seconds)

- Show the hero: "Know Your Haq. Claim Your Rights."
- Scroll through Problem → How It Works → Features → Impact
- Highlight: 50+ issues, 10 categories, 3 languages

## 2. Demo Scenario: Passport Delayed (90 seconds)

Click **"Ask HaqAI Now"** → Navigate to `/ask`

Click the **"Passport Delayed"** demo button.

Point out the structured response:
- **Situation Summary** — AI understood the issue
- **Your Rights** — Clear rights explanation, no jargon
- **Recommended Action** — Numbered step-by-step guide
- **Relevant Authority** — DGIP / Regional Passport Office
- **Complaint Procedure** — How to file
- **Complaint Draft** — Ready-to-use in English, Urdu, Roman Urdu
- **Confidence Level** — "Verified from Knowledge Base"
- **Sources** — Knowledge base citations

Click **Copy** on the English complaint draft.

## 3. Demo Scenario: Police Took CNIC (60 seconds)

Click **"Police Took CNIC"** demo button.

Highlight:
- Severity badge shows "HIGH Priority"
- Authority: SHO / SP / Police Complaint Cell
- Urgent actionable steps
- Urdu complaint tab — switch to اردو tab

## 4. Multilingual Demo (30 seconds)

Type in Roman Urdu:
> "Mera passport delay ho gaya hai"

Show that the system detects language and responds appropriately.

## 5. Rights Library (45 seconds)

Navigate to **Rights Library** (`/library`)

- Show 58 records across 10 categories
- Click a category filter (e.g., "Labour Rights")
- Use search: type "salary"
- Click a record to show full detail page

## 6. Complaint Generator (45 seconds)

Navigate to **Complaint Generator** (`/complaint`)

Fill in:
- Name: Muhammad Ali
- Department: LESCO
- Issue: Electricity bill is 3x higher than meter reading

Click **Generate Complaint** → Show trilingual output → **Download TXT**

## 7. Technical Highlights (30 seconds)

> "Built with Next.js 15, TypeScript, and GPT-4o with RAG architecture. Works without API key in local fallback mode. Knowledge base designed for easy migration to PostgreSQL or Pinecone. Mobile-first, accessible, production-ready."

Show `/api/status`:
```json
{ "status": "ok", "mode": "local", "knowledgeBaseRecords": 58 }
```

## Closing (15 seconds)

> "HaqAI empowers every Pakistani citizen to know their rights and take action. Thank you."

## Backup Demo Scenarios

If time permits, also demo:
- **Salary Not Paid** — Labour rights, Labour Court
- **Electricity Overbilling** — LESCO, meter inspection
- **NADRA Rejected** — Appeal process, rejection reasons

## Q&A Preparation

**Q: Is this legal advice?**
A: No. HaqAI provides civic guidance and information. For complex legal matters, consult a lawyer.

**Q: How accurate is the information?**
A: Verified responses come from our curated knowledge base. Confidence levels are clearly marked.

**Q: Does it work offline?**
A: Local fallback mode works without OpenAI. Internet is needed to run the app.

**Q: How do you scale?**
A: JSON → PostgreSQL + pgvector → Pinecone. Architecture is designed for this migration.

**Q: What about data privacy?**
A: No conversations are stored. Stateless API, no user accounts in MVP.
