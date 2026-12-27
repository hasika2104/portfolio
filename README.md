# Ippili Hasika — Developer Portfolio

A modern, recruiter-focused personal portfolio website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

Every project, metric, skill, certification, achievement, resume download, and external link is sourced directly from the two uploaded resumes (`Hasika_Ippili_Resume.pdf` and `Ippili_Hasika_Data_Analyst_Resume.pdf`).

## Features

- **Editorial Light Theme** — Warm ivory/white surfaces with refined emerald green accents, `Plus Jakarta Sans` + `Instrument Serif` + `JetBrains Mono` typography, and a dark obsidian-emerald contact finale.
- **Hero & Dual Resume Downloads** — Animated role cycling (`Software Developer`, `Full-Stack Developer`, `Data Analyst`, `AI/ML Enthusiast`), an abstract Code/Data/AI triad visual, and direct downloads for both verified resume PDFs.
- **Interactive "Explore My Journey" Lens** — Lets recruiters switch between Software & Full-Stack, Data Analytics & Science, and AI & Machine Learning to view relevant skills and filter projects immediately.
- **Interactive Technical Skills** — Domain-filtered skill clusters with zero fake percentage meters. Clicking any skill highlights the matching projects where it is applied.
- **Flagship Project Showcase & Case Study Modal** — Distinct editorial visuals grounded in real resume metrics for:
  - **EconoCausal: Retail Pricing & Demand Analytics** (`73,100` rows, `18` SQL queries, `18` robustness checks, `6`-page Streamlit dashboard)
  - **AgroConnect – Smart Farmer Marketplace with AI Assistant** (React, Node.js, Express, MongoDB, REST APIs, n8n AI chatbot)
  - **AI Resume Analyzer & Career Copilot** (Python, FastAPI, NLP, RAG, PostgreSQL, OpenAI GPT)
  - **Customer Churn & Retention Intelligence Platform** (`7,043` IBM Telco records, `42.7%` vs `2.8%` churn finding, Random Forest ROC-AUC `0.842`, recall `77.8%`, `9`-page Streamlit dashboard)
  - **Swiggy Delivery Optimization (Case Study)** (`5,500+` synthetic records, `+76%` traffic transit increase, `0.81` distance–time correlation)
- **Animated Experience Timeline** — APSSDC Data Analysis Internship and applied engineering track.
- **Education, Certifications & Achievements** — ANITS B.Tech CS (`2023–2027`, `8.2/10` CGPA), APSSDC/Kaggle/Infosys Springboard certifications, `300+` LeetCode DSA profile link, Smart India Hackathon (SIH), and Adobe India Hackathon.
- **Honest, Working Contact Form** — Supports direct submissions via Formspree when `VITE_FORMSPREE_ENDPOINT` is configured. Otherwise, gracefully opens a pre-filled `mailto:` draft and offers one-click copy of both email and draft message.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Type-check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Optional: Enable Direct Contact Form Delivery (Formspree)

1. Create a free form at [formspree.io](https://formspree.io).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Set your endpoint:
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
   ```
4. Restart the dev server or redeploy with that environment variable configured.

## Deployment

### Vercel (Recommended)
1. Push this project to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
4. Optionally add `VITE_FORMSPREE_ENDPOINT` under **Settings → Environment Variables**.
5. Click **Deploy**.

### Netlify
1. Connect your GitHub repository at [app.netlify.com](https://app.netlify.com).
2. Build command: `npm run build` · Publish directory: `dist`.
3. Optionally add `VITE_FORMSPREE_ENDPOINT` in Site Environment Variables.
4. Click **Deploy site**.

## Updating Resume PDFs

Replace either PDF inside `public/resumes/` using the same filenames:
- `public/resumes/Hasika_Ippili_Resume.pdf`
- `public/resumes/Ippili_Hasika_Data_Analyst_Resume.pdf`

All download buttons in the navbar, hero, and contact section update automatically.
