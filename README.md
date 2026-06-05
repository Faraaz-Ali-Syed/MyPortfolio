# Syed Faraaz Ali — Portfolio

A fast, modern, "techy" personal portfolio with a 3D animated hero, built to showcase my work as a Full Stack Software Development Engineer.

🔗 **Live:** _add your Vercel URL after deploying_

---

## ✨ Features

- **3D animated hero** — deep starfield, a pointer-reactive distorted core, a tumbling neon ring, and floating glints (React Three Fiber / Three.js), lazy-loaded so it never blocks first paint.
- **Static "Quick Chat" query box** — a small floating chat box with pre-defined questions & answers about my work (typewriter reveal). 100% static, no AI and no network calls. Edit the Q&A in [`lib/faq.ts`](lib/faq.ts).
- **Holographic 3D-tilt project cards** that react to the pointer.
- **Smooth scroll-reveal animations** throughout (Framer Motion).
- **Glassmorphism + neon gradient** design system, fully responsive.
- **Single source of truth** — all content lives in [`lib/profile.ts`](lib/profile.ts). Edit one file to update the whole site.
- **SEO-ready** — OpenGraph + Twitter metadata, semantic markup, fully static output.
- **Accessible** — respects `prefers-reduced-motion`.

## 🧱 Tech Stack & Why

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 14 (App Router) + TypeScript** | Zero-config deploy on Vercel, static optimization for speed + SEO, type safety. |
| Styling | **Tailwind CSS** | Rapid, consistent design system; tiny purged production CSS. |
| 3D | **React Three Fiber + drei** | Declarative Three.js — animated 3D without imperative WebGL boilerplate. |
| Animation | **Framer Motion** | Scroll reveals, hover physics, and entrance choreography. |
| Icons | **lucide-react** | Clean, consistent SVG icon set. |

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. (Optional) set your site URL for metadata
cp .env.example .env.local
# edit NEXT_PUBLIC_SITE_URL

# 3. Run the dev server
npm run dev
# open http://localhost:3000

# Production build
npm run build && npm run start
```

## ✏️ Editing your content (works after deployment)

Everything visible on the site is driven by **[`lib/profile.ts`](lib/profile.ts)** —
name, summary, skills, experience, projects, education, certificates, and links.
Change the data there and the whole UI updates automatically. No need to touch components.

**To update content once the site is live on Vercel:**

1. Open [`lib/profile.ts`](lib/profile.ts) and edit the text/arrays (keep the quotes
   and commas intact; copy an existing `{ ... }` block to add a new item).
2. Commit and push to GitHub:
   ```bash
   git add lib/profile.ts
   git commit -m "Update portfolio content"
   git push
   ```
3. Vercel detects the push and **auto-redeploys in ~1–2 minutes** — your changes go live.

> The **resume link is the one thing you don't edit in code** — it's controlled by the
> `RESUME_URL` environment variable in Vercel (see below), so you can change it live
> without touching the repo.

## 📁 Project Structure

```
app/
  layout.tsx        # root layout, fonts, SEO metadata
  page.tsx          # page composition
  globals.css       # design tokens + Tailwind layers
components/
  Hero, About, Skills, Experience, Projects, Education, Contact, Navbar, Footer
  three/            # React Three Fiber 3D scene (lazy-loaded)
  ui/Section.tsx    # shared section + scroll-reveal helpers
lib/
  profile.ts        # ← single source of truth for all content
```

## ☁️ Deploy to Vercel

1. Push this repo to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to **[vercel.com](https://vercel.com)** → **New Project** → import the repo.
   Vercel auto-detects Next.js — no config needed.
3. Under **Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://faraaz.vercel.app`) for correct OpenGraph/SEO links.
   - `RESUME_URL` = the public link to your resume/CV.
   Then redeploy.
4. Done — every push to `main` auto-deploys.

### 🔄 Updating your resume link without touching code

All "Resume" buttons point to the **`/resume`** route, which redirects to the
`RESUME_URL` environment variable **at request time**. To change where it points
(e.g. a new Google Drive file), just update `RESUME_URL` in
**Vercel → Settings → Environment Variables** and redeploy — no code change needed.

> `.env.local` is gitignored and never committed. Configure env vars in the Vercel dashboard, not in the repo.

---

Built with Next.js, Three.js & Tailwind CSS.
