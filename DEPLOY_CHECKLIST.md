# GitHub Pages Deployment Checklist

## Pre-Deployment (Complete These First)

### 1. File Structure Decision
Choose one option:

- [ ] **Option A:** Move `/website/` contents to root
  ```bash
  cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism
  mv website/* .
  mv website/.* . 2>/dev/null || true
  rmdir website
  ```

- [ ] **Option B:** Rename `/website/` to `/docs/`
  ```bash
  cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism
  mv website docs
  ```

### 2. Verify Files
- [x] `.gitignore` created
- [x] `404.html` created
- [ ] `index.html` in correct location (root or /docs)
- [ ] `css/styles.css` accessible
- [ ] `js/main.js` accessible

### 3. Test Locally
```bash
# If using Option A (root)
cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism
python -m http.server 8000

# If using Option B (docs)
cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism/docs
python -m http.server 8000
```
- [ ] Site loads at http://localhost:8000
- [ ] All CSS styles apply
- [ ] JavaScript works
- [ ] No console errors

---

## GitHub Setup

### 4. Create GitHub Repository
- [ ] Go to https://github.com/new
- [ ] Repository name: `swiss-modernism` (or your choice)
- [ ] Visibility: **Public**
- [ ] Do NOT initialize with README
- [ ] Click "Create repository"
- [ ] Copy repository URL

### 5. Configure Local Git
```bash
cd c:/Users/leone/OneDrive/Desktop/Coporate_Modernism

# Check current branch
git branch

# If on 'dev', rename to 'main'
git branch -m dev main

# Or create new 'main' branch
git checkout -b main
```

- [ ] On `main` branch
- [ ] All files staged (`git add .`)
- [ ] Initial commit made

### 6. Connect to GitHub
```bash
# Replace YOUR-USERNAME with your GitHub username
git remote add origin https://github.com/YOUR-USERNAME/swiss-modernism.git

# Verify
git remote -v

# Push
git push -u origin main
```

- [ ] Remote added successfully
- [ ] Pushed to GitHub
- [ ] Files visible on GitHub

---

## GitHub Pages Configuration

### 7. Enable GitHub Pages
- [ ] Go to repository Settings
- [ ] Click "Pages" in sidebar
- [ ] Source: "Deploy from a branch"
- [ ] Branch: `main`
- [ ] Folder: `/` (root) or `/docs` (depending on your choice)
- [ ] Click "Save"

### 8. Wait for Deployment
- [ ] Check "Actions" tab
- [ ] Wait for green checkmark (1-3 minutes)
- [ ] Note your site URL: `https://YOUR-USERNAME.github.io/swiss-modernism/`

---

## Post-Deployment Verification

### 9. Test Live Site
- [ ] Visit `https://YOUR-USERNAME.github.io/swiss-modernism/`
- [ ] Site loads correctly
- [ ] All sections visible
- [ ] Navigation works
- [ ] Mobile menu functions
- [ ] Forms work (if applicable)

### 10. Check Assets
Open browser DevTools (F12) and check:
- [ ] No 404 errors in Console
- [ ] All CSS files load
- [ ] All JS files load
- [ ] All images load
- [ ] No CORS errors

### 11. Mobile Testing
- [ ] Test on mobile device or DevTools mobile view
- [ ] Responsive layout works
- [ ] Touch interactions work
- [ ] No horizontal scroll

### 12. Performance Audit
Run Lighthouse in Chrome DevTools:
- [ ] Performance > 90
- [ ] Accessibility > 90
- [ ] Best Practices > 90
- [ ] SEO > 90

---

## Optional Enhancements

### 13. Custom Domain (Optional)
- [ ] Purchase domain
- [ ] Add to GitHub Pages settings
- [ ] Configure DNS records
- [ ] Wait for SSL certificate (24-48 hours)
- [ ] Enable "Enforce HTTPS"

### 14. Analytics (Optional)
- [ ] Set up Google Analytics
- [ ] Add tracking code to `index.html`
- [ ] Verify tracking works

### 15. SEO Optimization (Optional)
- [ ] Add meta description
- [ ] Add Open Graph tags
- [ ] Create `sitemap.xml`
- [ ] Create `robots.txt`
- [ ] Submit to Google Search Console

---

## Troubleshooting

### If Site Doesn't Load
1. Check GitHub Actions for errors
2. Verify branch and folder settings in Pages
3. Wait 5 minutes and hard refresh (Ctrl+Shift+R)
4. Check repository is Public

### If Assets Don't Load (404 Errors)
1. Verify file paths are relative (`./css/` not `/css/`)
2. Check file name case sensitivity
3. Ensure files are in correct directory
4. Check browser Console for specific errors

### If Changes Don't Appear
1. Hard refresh browser (Ctrl+Shift+R)
2. Clear browser cache
3. Wait 1-5 minutes for GitHub to rebuild
4. Check commit was pushed (`git log`)

---

## Success Criteria

✅ All items checked above  
✅ Site accessible at GitHub Pages URL  
✅ No console errors  
✅ Mobile responsive  
✅ Lighthouse score > 90  
✅ HTTPS enabled  

---

## Next Steps After Deployment

1. **Share your site:** Post the URL on social media
2. **Monitor:** Check GitHub Actions for any issues
3. **Update regularly:** Make improvements and push changes
4. **Backup:** Keep local copy and consider additional backups

---

## Quick Commands Reference

```bash
# Make changes
git add .
git commit -m "Update: description"
git push origin main

# Check status
git status
git log --oneline

# Test locally
python -m http.server 8000

# Pull latest
git pull origin main
```

---

**Deployment Date:** _______________  
**Site URL:** _______________  
**Repository URL:** _______________
