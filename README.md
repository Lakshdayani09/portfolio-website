# Laksh Dayani — Portfolio Website

A clean, responsive, zero-build, **Vercel-ready** portfolio website built for **Laksh Dayani (AI Agent & Automation Engineer)**, mirroring the layout, color system, typography (`Inter`, `Sora`, `JetBrains Mono`), ambient radial orbs, glassmorphic modals, dark/light theme toggle, and AI chat assistant drawer of `https://vaishnavi-portfolio-alpha.vercel.app/`.

## Structure

- `index.html` — Semantic layout, navigation, sections, modals, and chat drawer.
- `styles.css` — Exact dark & light theme CSS tokens, responsive grids, filter tabs, glassmorphic overlays, and printable résumé layout.
- `data.js` — Single source of truth for **all** resume details, links, placeholder slots, and projects.
- `app.js` — Interactive theme toggle, mobile navigation, Projects category filter tabs (`All` / `AI & ML` / `Android`), Project Detail modal, Résumé modal, copy-to-clipboard buttons, and resume-grounded AI chat assistant.
- `vercel.json` — Security headers and clean URLs for instant Vercel deployment.

## Customizing Placeholders (`data.js`)

Open `data.js` and update any empty string (`""`) slots:

1. **Social Links (`profile.links`)**: **LinkedIn** and **GitHub** are already configured. Add your **LeetCode** profile URL when ready.
2. **Project Links (`projects[].links`)**: **Resume RAG Analyzer** is linked to both your Render Live API (`https://resume-rag-api-xz8z.onrender.com/docs`) and GitHub repo (`Rag-resume-analyzer`), and **Vaani Desk**, **Sign Language Recognition System**, **Stock Market Predictions**, and **3D Model Construction Model** are all linked to their GitHub repositories. Add remaining GitHub repo URLs (**GoldiCash**, **MyAstroTalk**) and **Demo Video** URLs (YouTube, Loom, or `.mp4`) once recorded.
3. **Profile Photo**: Save your headshot to `assets/headshot.jpg` and set `profile.headshotUrl = "assets/headshot.jpg"`.
4. **PDF Résumé**: Save your PDF to `assets/Laksh_Dayani_Resume.pdf` and set `profile.resumePdfUrl = "assets/Laksh_Dayani_Resume.pdf"`. (Until set, the Résumé modal renders a crisp printable HTML résumé.)
5. **All 7 Projects Included**: All 5 résumé projects plus 2 AI/Python GitHub projects (**Stock Market Predictions** and **3D Model Construction Model**).

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Leave Framework Preset as **Other** (no build command needed) and click **Deploy**.

## Deploy to Render (Static Site Alternative)

1. Push this folder to a GitHub repository.
2. In Render, click **New + → Static Site** and connect the repository.
3. Leave **Build Command** empty, set **Publish Directory** to `.`, and click **Create Static Site**.
