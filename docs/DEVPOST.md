# HaqAI — Devpost Submission

## Project Name
**HaqAI** — AI-Powered Citizen Rights & Complaint Assistant for Pakistan

## Tagline
Know Your Haq. Claim Your Rights.

## Inspiration

Every day, millions of Pakistanis face problems with government departments — delayed passports, unpaid salaries, police misconduct, utility overbilling. Most don't know their rights, don't know the correct procedure, and don't know where to complain. They accept unfair treatment because civic information is locked behind bureaucratic walls and legal jargon.

We built HaqAI to change this.

## What it does

HaqAI is an AI-powered civic guidance platform that helps Pakistani citizens:

1. **Understand their rights** — Clear explanations without legal jargon
2. **Know the correct procedure** — Step-by-step actionable guidance
3. **Find the responsible authority** — Which office handles their issue
4. **Generate formal complaints** — Ready-to-use letters in English, Urdu, and Roman Urdu
5. **Navigate public services** — Across 10 categories and 58+ civic issues

Users simply describe their problem in plain language — "My passport is delayed" or "Mera passport delay ho gaya hai" — and receive structured guidance with complaint drafts they can copy or download.

## How we built it

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Backend:** Next.js API Routes (serverless)
- **AI:** OpenAI GPT-4o with RAG (Retrieval-Augmented Generation)
- **Knowledge Base:** 58 curated civic records in structured JSON
- **Fallback:** Local mode works without any API key
- **Architecture:** Designed for easy migration to PostgreSQL/Pinecone

Key technical decisions:
- RAG architecture ensures AI responses are grounded in verified civic data
- Local fallback mode makes the app demo-ready without API dependencies
- Multilingual detection (English, Urdu script, Roman Urdu) for accessibility
- Structured JSON output for consistent, actionable guidance

## Challenges we ran into

1. **Curating accurate civic data** — Pakistani government procedures vary by province and change frequently. We focused on federal-level procedures with the most common issues.
2. **Multilingual AI responses** — Ensuring the AI responds in the user's language (not just translating) required careful prompt engineering.
3. **Balancing simplicity with accuracy** — Citizens need simple language, but guidance must be legally sound. We use confidence levels to distinguish verified vs. general guidance.

## Accomplishments that we're proud of

- 58 realistic civic knowledge records across 10 categories
- Full trilingual support (English, Urdu, Roman Urdu)
- Works completely offline in local fallback mode
- Production-ready UI that looks trustworthy and government-tech appropriate
- One-click demo scenarios for live presentations
- Complete documentation package (architecture, API, deployment, demo script)

## What we learned

- Civic tech must prioritize accessibility over features — simple language wins
- RAG is essential for domain-specific AI — generic LLM responses aren't trustworthy for legal/civic guidance
- Pakistani citizens need Roman Urdu support as much as Urdu script
- A well-structured knowledge base is more valuable than a fancy AI model

## What's next for HaqAI

1. Expand to 200+ knowledge records with provincial specifics
2. Voice input for Urdu speakers
3. WhatsApp bot for reach to feature phone users
4. Integration with Pakistan Citizen Portal for direct complaint filing
5. Mobile app and offline PWA mode
6. Partnership with legal aid organizations

## Built With

- nextjs
- typescript
- openai
- tailwindcss
- react
- rag
- civic-tech

## Try it out

```bash
git clone <repo>
cd HaqAI
npm install
npm run dev
```

Open http://localhost:3000 and click "Passport Delayed" demo scenario.
