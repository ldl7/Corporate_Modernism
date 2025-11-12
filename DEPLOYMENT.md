# Swiss Modernism - GitHub Pages Deployment Plan

## Overview
Optimized deployment strategy for the Swiss Modernism static website to GitHub Pages.

**Project Type:** Static HTML/CSS/JS (no build process required)  
**Current State:** Git repository on `dev` branch  
**Structure:** Website files in `/website/` subdirectory  
**Location:** OneDrive folder (requires special handling)

---

## 🚀 Quick Start (Choose One)

### Option 1: Automated Deployment (Recommended)
Run the PowerShell script:
```powershell
cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism
.\deploy.ps1
```
The script will guide you through all steps interactively.

### Option 2: Manual Deployment
Follow the detailed steps below or use the checklist in `DEPLOY_CHECKLIST.md`.

### Option 3: Step-by-Step Checklist
Open `DEPLOY_CHECKLIST.md` and check off each item as you complete it.

---

## 📋 Supporting Files Created

- ✅ `.gitignore` - Prevents committing unnecessary files
- ✅ `website/404.html` - Custom 404 error page
- ✅ `deploy.ps1` - Automated deployment script
- ✅ `DEPLOY_CHECKLIST.md` - Interactive checklist

---

## Prerequisites
- [x] GitHub account
- [x] Git installed locally
- [x] Existing project codebase
- [ ] GitHub repository created

---

## Critical Pre-Deployment Steps

### Step 1: Create Essential Files

#### 1.1 Create `.gitignore`
```bash
# Navigate to project root
cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism
```

Create `.gitignore` with:
```
# OS Files
.DS_Store
Thumbs.db
desktop.ini

# IDE
.vscode/
.idea/
*.swp
*.swo

# Logs
*.log
npm-debug.log*

# Temporary files
*.tmp
*.temp
```

#### 1.2 Create `404.html` in `/website/`
GitHub Pages custom 404 page for better UX.

#### 1.3 Restructure for GitHub Pages
**Problem:** Website files are in `/website/` subdirectory  
**Solution:** Two options:

**Option A (Recommended): Move files to root**
```bash
# Move all website files to root
mv website/* .
rmdir website
```

**Option B: Use `/docs` folder**
```bash
# Rename website to docs
mv website docs
```
Then configure GitHub Pages to serve from `/docs` folder.

---

## Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `swiss-modernism` (or your preferred name)
3. Visibility: **Public** (required for free GitHub Pages)
4. **Do NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

---

## Step 3: Prepare Local Repository

### 3.1 Clean Up Git Status
```bash
cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism

# Check current status
git status

# Stage only project files (not parent directory files)
git add .
git add .gitignore
```

### 3.2 Handle OneDrive Sync Issues
**Important:** OneDrive can cause Git conflicts. Best practices:

```bash
# Ensure OneDrive is fully synced before Git operations
# Check OneDrive icon in system tray - should show green checkmark

# If issues persist, consider moving repository outside OneDrive:
# cd c:/Projects
# git clone <your-repo-url>
```

### 3.3 Create Main Branch from Dev
```bash
# Create main branch from current dev branch
git checkout -b main

# Or rename dev to main
git branch -m dev main
```

---

## Step 4: Connect to GitHub

```bash
# Add GitHub remote (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/swiss-modernism.git

# Verify remote
git remote -v

# Initial commit (if not already committed)
git add .
git commit -m "Initial commit: Swiss Modernism static website"

# Push to GitHub
git push -u origin main
```

---

## Step 5: Configure GitHub Pages

### 5.1 Basic Setup (No GitHub Actions)
1. Go to repository **Settings** → **Pages**
2. Under "Source": Select **Deploy from a branch**
3. Branch: Select **main**
4. Folder: Select **/ (root)** or **/docs** (depending on Step 1.3)
5. Click **Save**

### 5.2 Wait for Deployment
- GitHub will automatically deploy (takes 1-3 minutes)
- Check **Actions** tab for deployment status
- Site will be available at: `https://YOUR-USERNAME.github.io/swiss-modernism/`

---

## Step 6: Fix Path Issues (Critical)

### 6.1 Update Base Path in HTML
If deployed to subdirectory (`username.github.io/repo-name/`), update paths:

**Before:**
```html
<link rel="stylesheet" href="css/styles.css">
<script src="js/main.js"></script>
```

**After:**
```html
<link rel="stylesheet" href="./css/styles.css">
<script src="./js/main.js"></script>
```

### 6.2 Test Locally
```bash
# Serve locally to test paths
python -m http.server 8000
# Or
npx http-server
```

Visit `http://localhost:8000` and verify all assets load.

---

## Step 7: Advanced Setup (Optional)

### 7.1 Custom Domain
1. Purchase domain (e.g., `swissmodernism.com`)
2. In GitHub repo: **Settings** → **Pages** → **Custom domain**
3. Add your domain and click **Save**
4. Configure DNS with your registrar:
   ```
   Type: CNAME
   Name: www
   Value: YOUR-USERNAME.github.io
   ```
5. Enable **Enforce HTTPS** (wait 24-48 hours for SSL certificate)

### 7.2 GitHub Actions (For Advanced Workflows)
**Note:** Not needed for static sites, but useful for:
- Automated testing
- Image optimization
- HTML minification

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy Static Site

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Pages
        uses: actions/configure-pages@v4
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: '.'  # or './docs' if using docs folder
      
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

Then in **Settings** → **Pages**: Change source to **GitHub Actions**.

---

## Step 8: Continuous Deployment Workflow

### Daily Updates
```bash
# 1. Make changes to files
# 2. Test locally
python -m http.server 8000

# 3. Commit and push
git add .
git commit -m "Update: [description]"
git push origin main

# 4. GitHub automatically deploys (1-3 minutes)
```

### Branch Strategy (Optional)
```bash
# Create feature branch
git checkout -b feature/new-section

# Make changes and commit
git add .
git commit -m "Add new section"

# Push feature branch
git push origin feature/new-section

# Create Pull Request on GitHub
# After review, merge to main → auto-deploys
```

---

## Troubleshooting

### Site Not Loading
1. **Check deployment status:** GitHub repo → **Actions** tab
2. **Verify branch/folder:** Settings → Pages (must match your setup)
3. **Wait 5 minutes:** Initial deployment can be slow
4. **Check URL:** Must be `https://username.github.io/repo-name/`

### Assets Not Loading (404 errors)
1. **Check paths:** Use relative paths (`./css/` not `/css/`)
2. **Case sensitivity:** GitHub Pages is case-sensitive (`Style.css` ≠ `style.css`)
3. **Browser DevTools:** Check Console for 404 errors

### OneDrive Sync Issues
1. **Pause OneDrive** during Git operations
2. **Move repo** outside OneDrive to `C:/Projects/`
3. **Use .gitignore** to exclude OneDrive metadata

### Changes Not Appearing
1. **Hard refresh:** Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)
2. **Clear cache:** Browser settings → Clear cache
3. **Check commit:** Verify changes were pushed (`git log`)
4. **Wait:** Can take 1-5 minutes for changes to propagate

---

## Performance Optimization

### Pre-Deployment Checklist
- [ ] Minify CSS (optional for small sites)
- [ ] Optimize images (WebP format, compress)
- [ ] Add meta tags for SEO
- [ ] Test on mobile devices
- [ ] Validate HTML (https://validator.w3.org/)
- [ ] Check accessibility (Lighthouse in Chrome DevTools)

### Post-Deployment
- [ ] Run Lighthouse audit
- [ ] Test on multiple browsers
- [ ] Verify all links work
- [ ] Check mobile responsiveness
- [ ] Test form submissions (if any)

---

## Security Best Practices

1. **Never commit sensitive data:**
   - API keys
   - Passwords
   - Personal information

2. **Use environment variables** for any dynamic data

3. **Enable HTTPS** (automatic with GitHub Pages)

4. **Review dependencies** (if adding any JS libraries)

---

## Maintenance Schedule

### Weekly
- Review GitHub Actions logs (if using)
- Check for broken links

### Monthly
- Update dependencies (if any)
- Review analytics (if configured)
- Test all interactive features

### Quarterly
- Accessibility audit
- Performance optimization review
- Content updates

---

## Quick Reference Commands

```bash
# Check status
git status

# Stage changes
git add .

# Commit
git commit -m "Your message"

# Push to GitHub (triggers deployment)
git push origin main

# Pull latest changes
git pull origin main

# View commit history
git log --oneline

# Test locally
python -m http.server 8000
```

---

## Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Documentation](https://git-scm.com/doc)
- [HTML Validator](https://validator.w3.org/)
- [WebAIM Accessibility Checker](https://wave.webaim.org/)

---

## Success Criteria

✅ Site accessible at `https://username.github.io/repo-name/`  
✅ All assets load correctly (CSS, JS, images)  
✅ Mobile responsive  
✅ No console errors  
✅ HTTPS enabled  
✅ Lighthouse score > 90  

---

## Notes

- **GitHub Pages Limits:** 1GB repository size, 100GB bandwidth/month
- **Build time:** 1-5 minutes per deployment
- **Custom domains:** Free with GitHub Pages
- **SSL certificates:** Automatic with GitHub Pages
- **Static sites only:** No server-side processing (PHP, Python, etc.)
