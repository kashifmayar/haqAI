# HaqAI — AI-Powered Citizen Rights Assistant for Pakistan

Empowering Pakistani citizens with practical civic guidance. Know your rights, find the right authority, and generate formal complaints — in simple language.

![HaqAI](https://img.shields.io/badge/HaqAI-Civic%20Tech-0D7C3E)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Deploy for hackathon (GitHub + Vercel + Devpost)

**Full guide:** [docs/HACKATHON_DEPLOY.md](docs/HACKATHON_DEPLOY.md)

1. Create repo on GitHub → `git push -u origin main`
2. Import repo on [vercel.com](https://vercel.com) → add `GROQ_API_KEY` env var → Deploy
3. Submit on Devpost with live URL + GitHub link

No API key required locally — HaqAI runs in **local mode** using the built-in knowledge base (real demo, zero cost).

For a **free live AI demo**, use [Groq](https://console.groq.com) (free tier, no credit card):

```env
GROQ_API_KEY=gsk-your-free-key-here
```

Or use OpenAI (paid):

```env
OPENAI_API_KEY=sk-your-key-here
```

## Features

- **Ask HaqAI** — AI chat for civic guidance with rights, steps, authority, and complaint drafts
- **Rights Library** — Browse 50+ civic issues across 10 categories
- **Complaint Generator** — Formal complaints in English, Urdu, and Roman Urdu
- **Multilingual** — English, Urdu (اردو), and Roman Urdu support
- **Demo Scenarios** — One-click demo for judges (passport, police, salary, electricity, NADRA)
- **Local Fallback** — Works without OpenAI API key

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, shadcn/ui |
| Backend | Next.js API Routes |
| AI | OpenAI GPT-4o + local fallback |
| Knowledge | JSON knowledge base + RAG retrieval |
| Icons | Lucide React |

## Project Structure

```
src/
├── app/                    # Pages and API routes
│   ├── api/chat/           # AI chat endpoint
│   ├── api/complaint/      # Complaint generator
│   ├── api/knowledge/      # Knowledge base API
│   ├── ask/                # Main chat experience
│   ├── library/            # Rights library
│   ├── complaint/          # Standalone complaint generator
│   └── about/              # About page
├── components/             # UI components
│   ├── ui/                 # shadcn/ui primitives
│   ├── layout/             # Header, Footer
│   ├── guidance-card.tsx   # AI response display
│   └── demo-scenarios.tsx  # Demo buttons
└── lib/
    ├── knowledge-base.json # 50+ civic records
    ├── rag.ts              # RAG retrieval engine
    ├── ai.ts               # OpenAI integration
    ├── local-fallback.ts   # Offline AI mode
    └── types.ts            # TypeScript types
docs/                       # Hackathon deliverables
```

## Categories Covered

1. NADRA Services
2. Passport Services
3. Driving License Services
4. Labour Rights
5. Consumer Protection
6. Utility Complaints
7. Police Interaction
8. Public Service Complaints
9. Local Government Services
10. Women's Rights Resources

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat` | Generate civic guidance |
| POST | `/api/complaint` | Generate complaint letter |
| GET | `/api/knowledge` | Search/browse knowledge base |
| GET | `/api/status` | System status and mode |

See [docs/API.md](docs/API.md) for full documentation.

## Documentation

- [System Architecture](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [API Documentation](docs/API.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Demo Script](docs/DEMO_SCRIPT.md)
- [Future Roadmap](docs/ROADMAP.md)
- [Devpost Submission](docs/DEVPOST.md)

## License

Built for hackathon demonstration. MIT License.
