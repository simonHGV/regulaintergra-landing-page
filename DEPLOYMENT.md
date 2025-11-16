# GitHub Pages Deployment Guide

This site is configured to deploy automatically to GitHub Pages at **regulaintegra.com**.

## 🚨 Troubleshooting "Page Not Found"

If you're seeing a "Page Not Found" error, follow these steps in order:

### Step 1: Enable GitHub Pages with Actions
1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, make sure **GitHub Actions** is selected (NOT "Deploy from a branch")
4. Under **Custom domain**, enter `regulaintegra.com` and click **Save**
5. Wait for the DNS check to complete (may show a warning initially - this is normal)

### Step 2: Trigger the Deployment
The deployment workflow needs to run at least once. You have two options:

**Option A: Push a commit**
```bash
git add .
git commit -m "Trigger deployment"
git push origin main
```

**Option B: Manually trigger the workflow**
1. Go to your repository on GitHub
2. Click the **Actions** tab
3. Select "Deploy to GitHub Pages" workflow on the left
4. Click the **Run workflow** button (top right)
5. Select the `main` branch and click **Run workflow**

### Step 3: Monitor the Deployment
1. In the **Actions** tab, watch the workflow progress
2. Wait for both "build" and "deploy" jobs to complete (green checkmarks)
3. This usually takes 2-5 minutes

### Step 4: Verify DNS Configuration
In your domain registrar (where you bought regulaintegra.com), verify these DNS records exist:

**For apex domain (regulaintegra.com):**
```
Type: A     Name: @     Value: 185.199.108.153
Type: A     Name: @     Value: 185.199.109.153
Type: A     Name: @     Value: 185.199.110.153
Type: A     Name: @     Value: 185.199.111.153
```

**For www subdomain (recommended):**
```
Type: CNAME     Name: www     Value: yourusername.github.io
```
(Replace `yourusername` with your actual GitHub username)

**Note:** DNS changes can take 24-48 hours to fully propagate, but usually work within 1 hour.

### Step 5: Check Deployment Status
After the workflow completes:
1. Go to **Settings** → **Pages** again
2. You should see: "Your site is live at https://regulaintegra.com"
3. If you see a warning about DNS, wait a few minutes and refresh
4. Click the **Visit site** link to test

### Step 6: Clear Cache and Test
1. Open an incognito/private browser window
2. Visit https://regulaintegra.com
3. If it still doesn't work, try:
   - https://yourusername.github.io (replace with your GitHub username)
   - If this works, the issue is DNS configuration

## Common Issues

### Issue: "Enforce HTTPS" is unchecked
- **Solution:** After DNS is verified, check the "Enforce HTTPS" box in Settings → Pages
- Wait 5-10 minutes for the certificate to provision

### Issue: GitHub Pages shows "Deploy from a branch"
- **Solution:** Change the source to "GitHub Actions" in Settings → Pages

### Issue: Workflow fails with "Resource not accessible"
- **Solution:** 
  1. Go to Settings → Actions → General
  2. Under "Workflow permissions", select "Read and write permissions"
  3. Check "Allow GitHub Actions to create and approve pull requests"
  4. Click **Save**
  5. Re-run the workflow

### Issue: DNS not verified after 24 hours
- **Solution:** Remove and re-add the custom domain in Settings → Pages

## Quick Setup Checklist

Use this checklist to ensure everything is configured:

- [ ] Repository Settings → Pages → Source set to "GitHub Actions"
- [ ] Repository Settings → Pages → Custom domain set to "regulaintegra.com"
- [ ] Repository Settings → Actions → Workflow permissions set to "Read and write"
- [ ] DNS A records pointing to GitHub's IPs (4 records)
- [ ] CNAME file exists in `/public/CNAME` with "regulaintegra.com"
- [ ] `.nojekyll` file exists in `/public/`
- [ ] GitHub Actions workflow has run successfully (green checkmark)
- [ ] Settings → Pages shows "Your site is live"

## Automatic Deployment

Once set up, the site deploys automatically when you:
- Push to the `main` branch
- Manually trigger the workflow from the Actions tab

## Build Process

The workflow (`.github/workflows/jekyll-gh-pages.yml`):
1. Checks out your code
2. Installs Node.js 20 and dependencies
3. Runs `npm run build` to create the production bundle
4. Deploys the `dist` folder to GitHub Pages

## Files Configured

- `.github/workflows/jekyll-gh-pages.yml` - GitHub Actions workflow
- `vite.config.ts` - Base path set to `/` for custom domain
- `public/CNAME` - Custom domain configuration (regulaintegra.com)
- `public/.nojekyll` - Disables Jekyll processing
- `CNAME` (root) - Backup custom domain file

## Local Development

```bash
npm install
npm run dev
```

Visit http://localhost:5173 to see your site locally.

## Manual Build

```bash
npm run build
npm run preview
```

The built files will be in the `dist` directory.
You can preview the production build at http://localhost:4173

## Need Help?

1. Check the Actions tab for workflow errors
2. Verify all checklist items above are complete
3. Wait at least 1 hour after DNS changes
4. Try accessing via https://yourusername.github.io first
