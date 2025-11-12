# Swiss Modernism - GitHub Pages Deployment Script
# PowerShell script for Windows

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Swiss Modernism - GitHub Pages Deployment" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if command exists
function Test-Command {
    param($Command)
    $null -ne (Get-Command $Command -ErrorAction SilentlyContinue)
}

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow

if (-not (Test-Command git)) {
    Write-Host "❌ Git is not installed. Please install Git first." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Git found" -ForegroundColor Green

if (-not (Test-Command python)) {
    Write-Host "⚠️  Python not found. You won't be able to test locally." -ForegroundColor Yellow
} else {
    Write-Host "✅ Python found" -ForegroundColor Green
}

Write-Host ""

# Step 1: Choose deployment structure
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 1: Choose Deployment Structure" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Current structure: Website files are in /website/ subdirectory"
Write-Host ""
Write-Host "Choose deployment option:"
Write-Host "  1) Move files to root (Recommended)"
Write-Host "  2) Rename to /docs folder"
Write-Host "  3) Skip (already configured)"
Write-Host ""

$choice = Read-Host "Enter choice (1-3)"

switch ($choice) {
    "1" {
        Write-Host "Moving files to root..." -ForegroundColor Yellow
        if (Test-Path "website") {
            Move-Item -Path "website\*" -Destination "." -Force
            Remove-Item "website" -Recurse -Force
            Write-Host "✅ Files moved to root" -ForegroundColor Green
        } else {
            Write-Host "⚠️  /website/ directory not found. Skipping." -ForegroundColor Yellow
        }
    }
    "2" {
        Write-Host "Renaming to /docs..." -ForegroundColor Yellow
        if (Test-Path "website") {
            Rename-Item -Path "website" -NewName "docs"
            Write-Host "✅ Renamed to /docs" -ForegroundColor Green
        } else {
            Write-Host "⚠️  /website/ directory not found. Skipping." -ForegroundColor Yellow
        }
    }
    "3" {
        Write-Host "Skipping structure change..." -ForegroundColor Yellow
    }
    default {
        Write-Host "Invalid choice. Exiting." -ForegroundColor Red
        exit 1
    }
}

Write-Host ""

# Step 2: Test locally
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 2: Test Locally (Optional)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Would you like to test the site locally before deploying? (y/n)"
$testLocal = Read-Host

if ($testLocal -eq "y" -or $testLocal -eq "Y") {
    if (Test-Command python) {
        Write-Host "Starting local server on http://localhost:8000" -ForegroundColor Yellow
        Write-Host "Press Ctrl+C to stop the server when done testing" -ForegroundColor Yellow
        Write-Host ""
        python -m http.server 8000
    } else {
        Write-Host "Python not found. Skipping local test." -ForegroundColor Yellow
    }
}

Write-Host ""

# Step 3: Git configuration
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 3: Git Configuration" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check current branch
$currentBranch = git rev-parse --abbrev-ref HEAD 2>$null

if ($currentBranch -eq "dev") {
    Write-Host "Current branch: dev" -ForegroundColor Yellow
    Write-Host "Renaming to main..." -ForegroundColor Yellow
    git branch -m dev main
    Write-Host "✅ Branch renamed to main" -ForegroundColor Green
} elseif ($currentBranch -eq "main") {
    Write-Host "✅ Already on main branch" -ForegroundColor Green
} else {
    Write-Host "Creating main branch..." -ForegroundColor Yellow
    git checkout -b main
    Write-Host "✅ Main branch created" -ForegroundColor Green
}

Write-Host ""

# Step 4: GitHub repository setup
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 4: GitHub Repository Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Please complete these steps on GitHub:"
Write-Host "  1. Go to https://github.com/new"
Write-Host "  2. Repository name: swiss-modernism (or your choice)"
Write-Host "  3. Visibility: Public"
Write-Host "  4. Do NOT initialize with README"
Write-Host "  5. Click 'Create repository'"
Write-Host ""
Write-Host "Press Enter when you've created the repository..."
Read-Host

Write-Host ""
Write-Host "Enter your GitHub username:"
$username = Read-Host

Write-Host ""
Write-Host "Enter repository name (default: swiss-modernism):"
$repoName = Read-Host
if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "swiss-modernism"
}

$repoUrl = "https://github.com/$username/$repoName.git"

Write-Host ""
Write-Host "Repository URL: $repoUrl" -ForegroundColor Cyan

# Step 5: Add remote and push
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 5: Push to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if remote already exists
$existingRemote = git remote get-url origin 2>$null

if ($existingRemote) {
    Write-Host "Remote 'origin' already exists: $existingRemote" -ForegroundColor Yellow
    Write-Host "Would you like to update it? (y/n)"
    $updateRemote = Read-Host
    
    if ($updateRemote -eq "y" -or $updateRemote -eq "Y") {
        git remote set-url origin $repoUrl
        Write-Host "✅ Remote updated" -ForegroundColor Green
    }
} else {
    git remote add origin $repoUrl
    Write-Host "✅ Remote added" -ForegroundColor Green
}

Write-Host ""
Write-Host "Staging files..." -ForegroundColor Yellow
git add .

Write-Host "Creating commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Swiss Modernism static website"

Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
} else {
    Write-Host "❌ Push failed. Please check your credentials and try again." -ForegroundColor Red
    exit 1
}

Write-Host ""

# Step 6: Configure GitHub Pages
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 6: Configure GitHub Pages" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Please complete these steps on GitHub:"
Write-Host "  1. Go to https://github.com/$username/$repoName/settings/pages"
Write-Host "  2. Under 'Source': Select 'Deploy from a branch'"
Write-Host "  3. Branch: Select 'main'"

if ($choice -eq "2") {
    Write-Host "  4. Folder: Select '/docs'"
} else {
    Write-Host "  4. Folder: Select '/ (root)'"
}

Write-Host "  5. Click 'Save'"
Write-Host ""
Write-Host "Press Enter when you've configured GitHub Pages..."
Read-Host

Write-Host ""

# Step 7: Final instructions
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Deployment Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your site will be available at:" -ForegroundColor Green
Write-Host "  https://$username.github.io/$repoName/" -ForegroundColor Cyan
Write-Host ""
Write-Host "⏱️  Deployment takes 1-3 minutes. Please wait before visiting." -ForegroundColor Yellow
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Wait 2-3 minutes for GitHub to deploy"
Write-Host "  2. Visit your site URL"
Write-Host "  3. Check browser console for any errors (F12)"
Write-Host "  4. Test on mobile devices"
Write-Host "  5. Run Lighthouse audit in Chrome DevTools"
Write-Host ""
Write-Host "To make updates:" -ForegroundColor Yellow
Write-Host "  git add ."
Write-Host "  git commit -m 'Update: description'"
Write-Host "  git push origin main"
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Thank you for using Swiss Modernism!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
