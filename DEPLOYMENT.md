# GitHub Pages Deployment Guide

This site is configured to deploy automatically to GitHub Pages at **regulaintegra.com**.

## Setup Steps

### 1. Repository Settings
In your GitHub repository settings:
- Go to **Settings** → **Pages**
- Under **Source**, select **GitHub Actions**
- Under **Custom domain**, enter `regulaintegra.com` (already configured via CNAME file)

### 2. DNS Configuration
In your domain registrar's DNS settings, add these records:

**For apex domain (regulaintegra.com):**
```
A     185.199.108.153
A     185.199.109.153
A     185.199.110.153
A     185.199.111.153
```

**For www subdomain (optional):**
```
CNAME www.regulaintegra.com → yourusername.github.io
```

**Verification (if required):**
- Add the TXT record provided by GitHub in your repository settings

### 3. Automatic Deployment
The site deploys automatically when you:
- Push to the `main` branch
- Manually trigger the workflow from the Actions tab

### 4. Build Process
The workflow:
1. Checks out your code
2. Installs Node.js and dependencies
3. Runs `npm run build` to create the production bundle
4. Deploys the `dist` folder to GitHub Pages

### 5. Verify Deployment
After pushing:
1. Go to the **Actions** tab in your repository
2. Watch the "Deploy to GitHub Pages" workflow
3. Once complete, visit https://regulaintegra.com

## Files Configured

- `.github/workflows/jekyll-gh-pages.yml` - GitHub Actions workflow
- `vite.config.ts` - Base path set to `/` for custom domain
- `public/CNAME` - Custom domain configuration
- `public/.nojekyll` - Disables Jekyll processing

## Local Development

```bash
npm install
npm run dev
```

## Manual Build

```bash
npm run build
npm run preview
```

The built files will be in the `dist` directory.
