# GitHub Repository Setup Commands

## Run These Commands to Create and Deploy the Repository:

### 1. Create GitHub Repository
Go to https://github.com/new and create a new repository:
- **Name:** `qt-interactive-course`
- **Description:** `Interactive Trading Foundations Course Platform - Next.js + TypeScript + Tailwind CSS`
- **Visibility:** Public or Private (your choice)
- **DO NOT** initialize with README, .gitignore, or license (we already have these)

### 2. Push to GitHub
Once you create the repository, run these commands in this directory:

```bash
cd /data/.openclaw/workspace/qc-knowledge-base/products/qt/interactive-course-platform
git remote add origin https://github.com/YOUR-USERNAME/qt-interactive-course.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### 3. Deploy to Vercel
After pushing to GitHub, you can deploy to Vercel:

**Option A: Vercel CLI**
```bash
npx vercel login
npx vercel --prod
```

**Option B: Vercel Dashboard**
1. Go to https://vercel.com/dashboard
2. Click "Add New Project"
3. Import from your GitHub repository
4. Deploy automatically

## What You're Getting:

✅ **Complete Interactive Course Platform**
- 85+ Trading Foundations lessons transformed into interactive experience
- 26 interactive components (technical analysis tools, calculators, trackers)
- Full responsive design with QT branding
- Production-optimized build (79.9kB bundle size)

✅ **Features**
- Interactive charts and visualizations
- Progress tracking system
- Course navigation (sidebar, breadcrumbs)  
- Search and cross-linking
- Mobile optimization
- Offline capability

✅ **Technical Stack**
- Next.js 13+ with TypeScript
- Tailwind CSS with QT brand theme
- Chart.js for interactive visualizations
- Optimized for Vercel deployment

## Repository URL:
Once created: `https://github.com/YOUR-USERNAME/qt-interactive-course`

## Live URL:
After Vercel deployment: Will be automatically generated

---

**Status:** 🎉 Production-ready and waiting for deployment!