# Deploy HaqAI for Hackathon (15 minutes)

Follow these steps to get a **live URL** and **GitHub repo** for Devpost.

---

## Step 1: Push to GitHub

### 1a. Create a new repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `haqai` (lowercase)
3. **Do not** add README, .gitignore, or license (we already have them)
4. Click **Create repository**

### 1b. Push your code

Replace `YOUR_USERNAME` with your GitHub username, then run in PowerShell:

```powershell
cd E:\Project\HaqAI
git remote add origin https://github.com/YOUR_USERNAME/haqai.git
git push -u origin main
```

If prompted, sign in with GitHub (browser or personal access token).

**Verify:** Open `https://github.com/YOUR_USERNAME/haqai` — all files should be there.  
**Important:** `.env.local` is NOT uploaded (your Groq key stays private).

---

## Step 2: Deploy on Vercel (free)

1. Go to [vercel.com](https://vercel.com) → Sign up / Log in with **GitHub**
2. Click **Add New… → Project**
3. Import your `haqai` repository
4. **Environment Variables** — add:

   | Name | Value |
   |------|--------|
   | `GROQ_API_KEY` | Your Groq key from [console.groq.com](https://console.groq.com) |

5. Click **Deploy**
6. Wait ~2 minutes. Your live URL will be like:  
   `https://haqai-xxxxx.vercel.app`

### Test after deploy

- Open your Vercel URL
- Visit `/api/status` — should show `"mode": "groq"`
- Try **Ask HaqAI** → click **Passport Delayed**

---

## Step 3: Submit on Devpost

Go to your hackathon page on [devpost.com](https://devpost.com) and fill in:

| Devpost field | What to paste |
|---------------|---------------|
| **Project name** | HaqAI |
| **Tagline** | Know Your Haq. Claim Your Rights. |
| **Built with** | Next.js, TypeScript, Groq, Tailwind CSS, RAG |
| **Link to demo** | Your Vercel URL (e.g. `https://haqai-xxxxx.vercel.app`) |
| **Link to code** | `https://github.com/YOUR_USERNAME/haqai` |
| **Description** | Copy from [docs/DEVPOST.md](./DEVPOST.md) |

### Suggested demo flow (2 min video or live)

1. Landing page → **Ask HaqAI Now**
2. Click **Passport Delayed**
3. Show rights, steps, complaint draft (English + Urdu tabs)
4. **Rights Library** → search "salary"
5. **Complaint Generator** → generate & download

Full checklist: [SUBMISSION_CHECKLIST.md](./SUBMISSION_CHECKLIST.md)

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Vercel build fails | Check build logs; run `npm run build` locally first |
| AI not working on live site | Add `GROQ_API_KEY` in Vercel → Settings → Environment Variables → Redeploy |
| Still works without Groq | App falls back to local knowledge base mode |
| Git push rejected | Ensure repo is empty on GitHub (no auto-generated README) |

---

## Optional: Custom domain

Vercel → Project → Settings → Domains → add your domain.
