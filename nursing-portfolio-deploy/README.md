# Nursing Apprenticeship Portfolio

A professional portfolio website for a nursing apprenticeship application, built with React, Vite, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **React 19** – UI library
- **Vite 7** – Build tool
- **TypeScript** – Type safety
- **Tailwind CSS v4** – Styling
- **Framer Motion** – Animations
- **Lucide React** – Icons

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deploy to GitHub + Vercel

### 1. Push to GitHub

```bash
# Initialise git (skip if already a repo)
git init
git add .
git commit -m "Initial commit"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Vercel

**Option A – Vercel Dashboard (recommended)**
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"Add New → Project"**.
3. Import your GitHub repository.
4. Vercel auto-detects Vite. Leave all settings as default.
5. Click **"Deploy"**. Done! 🎉

**Option B – Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel --prod
```

Vercel will redeploy automatically on every push to `main`.

---

## Project Structure

```
├── public/
│   └── images/          # Static assets (hero image, logo)
├── src/
│   ├── App.tsx          # Main application component
│   ├── index.css        # Global styles & Tailwind theme
│   ├── main.tsx         # React entry point
│   └── utils/
│       └── cn.ts        # Class name utility
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Actions CI
├── vercel.json          # Vercel routing & cache config
├── vite.config.ts       # Vite build configuration
└── tsconfig.json        # TypeScript configuration
```
