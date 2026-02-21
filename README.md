# CapitalBase Waitlist

Standalone waitlist: one page, name + email, saves to Supabase. You get the signups and send people the demo link yourself.

## GitHub (new repo)

1. On GitHub: **New repository** (e.g. `capitalbase-waitlist`).
2. Don’t add a README or .gitignore; create an empty repo.
3. Locally, from this folder:

```bash
cd capitalbase-waitlist
git init
git add .
git commit -m "Initial: waitlist-only app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/capitalbase-waitlist.git
git push -u origin main
```

## Vercel (waitlist project)

1. **New Project** → Import the new GitHub repo `capitalbase-waitlist`.
2. **Root Directory:** leave empty (this repo root is the Next app).
3. **Environment Variables** (Settings → Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key  
   (Same Supabase project as your main app; same `waitlist_signups` table.)
4. Deploy. The waitlist URL is your Vercel URL for this project (e.g. `capitalbase-waitlist.vercel.app`).

## Supabase

Use the same Supabase project as your main app. Table `waitlist_signups` with columns: `id` (optional), `name`, `email`, `created_at`. RLS: allow anonymous insert; restrict read to your role if you want.

## Local run

```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase URL and anon key
npm install
npm run dev
```

Open http://localhost:3000 — single waitlist page.
