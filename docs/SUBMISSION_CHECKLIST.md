# Devpost Submission Checklist — HaqAI

Use this when filling out your Devpost hackathon entry.

## Required Links (fill after deploy)

| Field | Value |
|-------|-------|
| **Project Name** | HaqAI |
| **Tagline** | Know Your Haq. Claim Your Rights. |
| **GitHub Repository** | `https://github.com/YOUR_USERNAME/haqai` |
| **Live Demo URL** | `https://YOUR-PROJECT.vercel.app` |
| **Video Demo** | (optional) 2–3 min walkthrough |

## Elevator Pitch (copy-paste)

> HaqAI is an AI-powered citizen rights assistant for Pakistan. Citizens describe problems in plain English, Urdu, or Roman Urdu and get their rights, step-by-step guidance, the correct government authority, and ready-to-use complaint letters — no legal jargon.

## What to Demo in Video / Live

1. Landing page → **Ask HaqAI Now**
2. Click **Passport Delayed** demo scenario
3. Show structured response (rights, steps, authority, complaint draft)
4. Switch complaint to **Urdu** tab
5. **Rights Library** → search "salary"
6. **Complaint Generator** → generate and download

## Environment for Live Demo

Add in Vercel (or host) dashboard:

```
GROQ_API_KEY=your-groq-key
```

Without it, the app still works in **local mode** (knowledge base only).

## Tags for Devpost

`nextjs` `typescript` `ai` `civic-tech` `pakistan` `groq` `rag` `hackathon`

## Full Write-up

See [DEVPOST.md](./DEVPOST.md) for Inspiration, What it does, How we built it, Challenges, Accomplishments, What's next.
