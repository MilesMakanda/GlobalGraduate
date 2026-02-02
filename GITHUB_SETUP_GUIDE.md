# GitHub Push & Deployment Guide

Your code has been committed locally and is ready to push to GitHub! Follow these steps:

## Step 1: Create a Repository on GitHub

1. Go to https://github.com/new
2. Create a new repository with these settings:
   - **Repository name:** `abroadskills` (or your preferred name)
   - **Description:** "International student credential verification platform"
   - **Visibility:** Choose Public (for Vercel deployment) or Private
   - **Initialize repository:** Leave unchecked (we'll push existing code)
3. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

After creating the repo, GitHub will show you commands. Use these:

```bash
cd c:\Users\Miles\AbroadSkills
git remote add origin https://github.com/YOUR_USERNAME/abroadskills.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username**

## Step 3: Verify the Push

Check that your code appears on GitHub:
- Go to https://github.com/YOUR_USERNAME/abroadskills
- You should see all your files and folders

## Step 4: Deploy to Vercel (Next Step)

Once code is on GitHub:

1. Go to https://vercel.com
2. Click "New Project"
3. Select "Import from Git"
4. Choose "GitHub"
5. Select your `abroadskills` repository
6. Vercel auto-detects Next.js settings
7. Click "Deploy"

Your site will be live at: `abroadskills.vercel.app`

## Step 5: Connect Custom Domain

1. In Vercel dashboard → Project Settings → Domains
2. Add your domain: `abroadskills.com`
3. Update nameservers at your domain registrar (Namecheap, GoDaddy, etc.)
4. Vercel provides the nameserver addresses

---

## Git Commands Cheat Sheet

### Push changes (after making edits):
```bash
git add .
git commit -m "Your message here"
git push
```

### Check status:
```bash
git status
```

### View commit history:
```bash
git log --oneline
```

---

## Current Repository Status

✅ **Local:** Code committed and ready
- Latest commit: "Add complete AbroadSkills platform"
- 66 files added
- 12,366 insertions

⏳ **Remote:** Not yet connected to GitHub

**Next Action:** Follow Step 1-2 above to connect and push to GitHub

---

## Troubleshooting

### If you get "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/abroadskills.git
```

### If you get authentication error
1. Generate SSH key or Personal Access Token
2. https://github.com/settings/tokens (for token method)
3. Use token instead of password when prompted

### If push fails with "branch master/main"
```bash
git branch -M main
git push -u origin main
```

---

## Support

Need help?
- GitHub Docs: https://docs.github.com
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
