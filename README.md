# Ahmad Abdou — Portfolio Website

> Modern, high-performance portfolio website built with React 18, TypeScript, Tailwind CSS, and Vite. Designed for zero-friction deployment to **GitHub Pages**.

## 🚀 Live Demo & Sections

- **Hero & Key Stats**: Immediate focus on Applied AI, XAI, Linnaeus University, InfraVis, and arXiv publication.
- **About & Philosophy**: Narrative profile, core engineering values, and multilingual proficiency (Arabic, English, Swedish).
- **Research & Publications**: Dedicated card for arXiv:2507.22899 with an **Interactive Trajectory Visualizer Simulator**.
- **Featured Projects**: GenomeLens (InfraVis national infrastructure), Interactive AI, Trajectory Analytics & Foodi.
- **Experience & Education**: Tabbed career timeline tracking roles at InfraVis, Linnaeus Univ, Pixelpappa, and academic degrees.
- **Skills Matrix**: Categorized and searchable capabilities radar (AI & ML, Data Viz, Full-Stack, DevOps, Languages).
- **Interactive Terminal Console**: Built-in CLI tool for visitors and recruiters (`help`, `bio`, `skills`, `projects`, `contact`).
- **Contact**: One-click copy email/phone, timezone display, and direct mailer.

---

## 🛠️ Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 Deploying to GitHub Pages

### Option 1: Automatic Deployment (Recommended via GitHub Actions)
A pre-configured GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

1. Create a new repository on GitHub (e.g. `portfolio` or `<your-username>.github.io`).
2. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository settings:
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, select **GitHub Actions**.
   - Your site will automatically build and deploy every time you push to `main`!

### Option 2: One-Command Manual Deploy via `gh-pages`
```bash
npm run deploy
```
*(Ensure `git remote origin` is set before running)*
