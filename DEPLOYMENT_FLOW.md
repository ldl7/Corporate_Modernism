# GitHub Pages Deployment Flow

## Visual Deployment Process

```
┌─────────────────────────────────────────────────────────────────┐
│                     DEPLOYMENT OPTIONS                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┼─────────┐
                    │         │         │
                    ▼         ▼         ▼
            ┌───────────┐ ┌──────────┐ ┌──────────────┐
            │ Automated │ │  Manual  │ │  Checklist   │
            │  Script   │ │  Steps   │ │   Guided     │
            │deploy.ps1 │ │DEPLOY.md │ │CHECKLIST.md  │
            └─────┬─────┘ └────┬─────┘ └──────┬───────┘
                  │            │               │
                  └────────────┼───────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 1: FILE STRUCTURE                         │
│                                                                 │
│  Current:  /website/index.html                                 │
│                                                                 │
│  Choose:   Option A (Root)    OR    Option B (Docs)           │
│            /index.html               /docs/index.html          │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 2: LOCAL TESTING                          │
│                                                                 │
│  python -m http.server 8000                                    │
│  Visit: http://localhost:8000                                  │
│  ✓ Verify CSS loads                                           │
│  ✓ Verify JS works                                            │
│  ✓ No console errors                                          │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 3: GIT SETUP                              │
│                                                                 │
│  Current Branch: dev                                           │
│  Action: git branch -m dev main                                │
│  Result: main branch created                                   │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 4: GITHUB REPOSITORY                      │
│                                                                 │
│  1. Go to: https://github.com/new                              │
│  2. Name: swiss-modernism                                      │
│  3. Visibility: Public                                         │
│  4. Create repository                                          │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 5: CONNECT & PUSH                         │
│                                                                 │
│  git remote add origin https://github.com/USER/REPO.git        │
│  git add .                                                     │
│  git commit -m "Initial commit"                                │
│  git push -u origin main                                       │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 6: CONFIGURE PAGES                        │
│                                                                 │
│  Settings → Pages                                              │
│  Source: Deploy from branch                                    │
│  Branch: main                                                  │
│  Folder: / (root) or /docs                                     │
│  Save                                                          │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 7: DEPLOYMENT                             │
│                                                                 │
│  GitHub Actions runs automatically                             │
│  Duration: 1-3 minutes                                         │
│  Status: Check Actions tab                                     │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 8: VERIFICATION                           │
│                                                                 │
│  Visit: https://USERNAME.github.io/REPO/                       │
│  ✓ Site loads                                                  │
│  ✓ Assets load (CSS, JS, images)                              │
│  ✓ No 404 errors                                              │
│  ✓ Mobile responsive                                          │
│  ✓ Lighthouse score > 90                                       │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
                    ┌──────────────────┐
                    │   🎉 SUCCESS!    │
                    │  Site is Live    │
                    └──────────────────┘
```

---

## File Structure Decision Tree

```
┌─────────────────────────────────────────┐
│  Where are your website files?         │
└─────────────────────────────────────────┘
                  │
                  ▼
         ┌────────────────┐
         │  /website/     │
         │  subdirectory  │
         └────────────────┘
                  │
        ┌─────────┴─────────┐
        │                   │
        ▼                   ▼
┌──────────────┐    ┌──────────────┐
│  Option A    │    │  Option B    │
│  Move to /   │    │  Rename to   │
│  (root)      │    │  /docs/      │
└──────────────┘    └──────────────┘
        │                   │
        ▼                   ▼
┌──────────────┐    ┌──────────────┐
│ GitHub Pages │    │ GitHub Pages │
│ Folder: /    │    │ Folder: /docs│
└──────────────┘    └──────────────┘
        │                   │
        └─────────┬─────────┘
                  ▼
         ┌────────────────┐
         │  Both work!    │
         │  Choose based  │
         │  on preference │
         └────────────────┘
```

---

## Continuous Deployment Flow

```
┌──────────────┐
│  Make Changes│
│  to files    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Test Locally│
│  :8000       │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  git add .   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  git commit  │
│  -m "Update" │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  git push    │
│  origin main │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  GitHub      │
│  Auto-Deploy │
│  (1-3 min)   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Live Site   │
│  Updated! ✅ │
└──────────────┘
```

---

## Troubleshooting Decision Tree

```
┌─────────────────────┐
│  Is site loading?   │
└─────────────────────┘
         │
    ┌────┴────┐
    │         │
   YES       NO
    │         │
    │         ▼
    │    ┌─────────────────────┐
    │    │ Check GitHub Actions│
    │    │ for build errors    │
    │    └─────────────────────┘
    │              │
    │              ▼
    │    ┌─────────────────────┐
    │    │ Verify Pages config │
    │    │ Settings → Pages    │
    │    └─────────────────────┘
    │              │
    │              ▼
    │    ┌─────────────────────┐
    │    │ Wait 5 min & retry  │
    │    └─────────────────────┘
    │
    ▼
┌─────────────────────┐
│ Are assets loading? │
│ (CSS, JS, images)   │
└─────────────────────┘
         │
    ┌────┴────┐
    │         │
   YES       NO
    │         │
    │         ▼
    │    ┌─────────────────────┐
    │    │ Check file paths    │
    │    │ Use ./css/ not /css/│
    │    └─────────────────────┘
    │              │
    │              ▼
    │    ┌─────────────────────┐
    │    │ Check case          │
    │    │ sensitivity         │
    │    └─────────────────────┘
    │              │
    │              ▼
    │    ┌─────────────────────┐
    │    │ Open Console (F12)  │
    │    │ Check for 404s      │
    │    └─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  Everything works!  │
│  🎉 Success!        │
└─────────────────────┘
```

---

## Time Estimates

```
┌──────────────────────────────────────────────────┐
│  Deployment Method Comparison                    │
├──────────────────────────────────────────────────┤
│                                                  │
│  Automated Script (deploy.ps1)                  │
│  ████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  5-10 min │
│                                                  │
│  Manual Steps (DEPLOYMENT.md)                   │
│  ████████░░░░░░░░░░░░░░░░░░░░░░░░░░  15-20 min │
│                                                  │
│  Checklist (DEPLOY_CHECKLIST.md)                │
│  ██████░░░░░░░░░░░░░░░░░░░░░░░░░░░░  10-15 min │
│                                                  │
│  With Learning & Understanding                  │
│  ████████████████░░░░░░░░░░░░░░░░░░  30-45 min │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## Success Metrics

```
┌─────────────────────────────────────────────────┐
│  Deployment Success Checklist                  │
├─────────────────────────────────────────────────┤
│                                                 │
│  ✅ Site accessible via HTTPS                  │
│  ✅ All pages load correctly                   │
│  ✅ CSS styles applied                         │
│  ✅ JavaScript functional                      │
│  ✅ Images display                             │
│  ✅ Mobile responsive                          │
│  ✅ No console errors                          │
│  ✅ Lighthouse score > 90                      │
│  ✅ HTTPS certificate active                   │
│  ✅ Custom 404 page works                      │
│                                                 │
│  Score: ____ / 10                              │
│                                                 │
│  10/10 = Perfect Deployment! 🎉                │
│  8-9/10 = Good, minor tweaks needed            │
│  6-7/10 = Working, needs optimization          │
│  < 6/10 = Review troubleshooting guide         │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## File Dependencies

```
┌─────────────────────────────────────────────────┐
│  Deployment File Relationships                  │
└─────────────────────────────────────────────────┘

README.md ──────────┐
                    │
DEPLOYMENT.md ──────┼──→ Complete Guide
                    │
DEPLOY_CHECKLIST.md ┼──→ Step-by-Step
                    │
deploy.ps1 ─────────┼──→ Automation
                    │
DEPLOYMENT_SUMMARY ─┼──→ Overview
                    │
DEPLOYMENT_FLOW.md ─┘──→ Visual Guide (this file)

                    ↓
            All reference:
                    ↓
        ┌───────────────────────┐
        │  .gitignore           │
        │  website/404.html     │
        │  website/index.html   │
        │  website/css/         │
        │  website/js/          │
        └───────────────────────┘
```

---

## Quick Command Reference

```bash
# Navigate to project
cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism

# Test locally
python -m http.server 8000

# Check Git status
git status

# Stage changes
git add .

# Commit
git commit -m "Your message"

# Push (triggers deployment)
git push origin main

# View logs
git log --oneline

# Check remote
git remote -v
```

---

## Support Matrix

```
┌────────────────┬──────────┬──────────┬──────────┐
│   Question     │ README   │ DEPLOY   │CHECKLIST │
├────────────────┼──────────┼──────────┼──────────┤
│ Quick start?   │    ✅    │    ✅    │    ❌    │
│ Detailed steps?│    ❌    │    ✅    │    ✅    │
│ Troubleshoot?  │    ✅    │    ✅    │    ✅    │
│ Track progress?│    ❌    │    ❌    │    ✅    │
│ Automation?    │    ✅    │    ❌    │    ❌    │
│ Learning?      │    ❌    │    ✅    │    ✅    │
└────────────────┴──────────┴──────────┴──────────┘
```

---

**Use this flow diagram to visualize the deployment process and choose the best path for your needs.**
