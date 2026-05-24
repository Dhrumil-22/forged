# Deployment Guide for Forged Website

Your production build is ready in the `dist` folder. Here is how to get your live link:

## 1. Using Netlify (Fastest)
1. Go to [app.netlify.com](https://app.netlify.com) (Login or just use their "Drop to deploy" feature).
2. Open your file explorer to `C:\Users\91940\Downloads\@ COLLAGE\LJIET\SEM4\GEMCLI\FORGED_WEBSITE`.
3. **Drag and Drop** the folder named `dist` into the Netlify upload box.
4. Netlify will give you a public URL (e.g., `https://forged-v1.netlify.app`) to share with your friends!

## 2. Using Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` inside the `FORGED_WEBSITE` folder.
3. Follow the prompts to deploy.

## 3. GitHub Pages
If you want to use the repository you already have:
1. Go to your repo **Settings** > **Pages**.
2. Set Build and deployment Source to **GitHub Actions**.
3. I can create a `.github/workflows/deploy.yml` if you want it to be automatic.

---
Build completed on: 24 May 2026
