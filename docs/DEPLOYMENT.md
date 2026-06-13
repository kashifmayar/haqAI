# HaqAI Deployment Guide

## Local Development

```bash
# Clone and install
git clone <repo-url>
cd HaqAI
npm install

# Optional: Configure OpenAI
cp .env.example .env.local
# Edit .env.local and add OPENAI_API_KEY

# Start development server
npm run dev
```

Open http://localhost:3000

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | No | — | OpenAI API key for GPT-4o |
| `FORCE_LOCAL_MODE` | No | `false` | Force local fallback mode |

Without `OPENAI_API_KEY`, HaqAI runs in local mode using the built-in knowledge base.

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Add environment variable: `OPENAI_API_KEY`
4. Deploy

Vercel auto-detects Next.js and configures build settings.

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

## Deploy to Railway

1. Create project at [railway.app](https://railway.app)
2. Connect GitHub repository
3. Set environment variables
4. Railway auto-deploys on push

## Deploy with Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t haqai .
docker run -p 3000:3000 -e OPENAI_API_KEY=sk-... haqai
```

## Post-Deployment Checklist

- [ ] Verify `/api/status` returns `"status": "ok"`
- [ ] Test chat with demo scenario
- [ ] Test complaint generator
- [ ] Browse rights library
- [ ] Test on mobile device
- [ ] Verify local mode works without API key

## Performance Notes

- Knowledge base is loaded in-memory (fast for 50+ records)
- No database required for MVP
- Static pages are pre-rendered
- API routes are serverless functions
