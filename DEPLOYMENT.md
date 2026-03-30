# 🚀 Deployment Guide - San Matias Apostol Website

Complete guide to deploy the San Matias Apostol Catholic website to Vercel.

---

## 📋 Prerequisites

Before deploying, make sure you have:

- [ ] A GitHub account (for automatic deployments)
- [ ] A Vercel account (sign up at [vercel.com](https://vercel.com))
- [ ] The project code ready locally
- [ ] Node.js installed on your computer

---

## 🛠️ Step 1: Prepare Your Project

### 1.1 Verify Build Works Locally

```bash
cd "C:\Users\acsolomon\Downloads\Multi-page Catholic Website UI"
npm run build
```

**Expected output:**
```
✓ built in X.XXs
dist/index.html                   0.45 kB
dist/assets/index-XXX.css        121.89 kB
dist/assets/index-XXX.js         671.76 kB
```

### 1.2 Check Required Files

Ensure these files exist in your project root:

```
Multi-page Catholic Website UI/
├── vercel.json          ✅ (Auto-created for Vercel)
├── package.json         ✅ (Already exists)
├── vite.config.ts       ✅ (Already exists)
├── index.html           ✅ (Already exists)
└── src/                 ✅ (Source code)
```

---

## 📦 Step 2: Push to GitHub (Recommended for Auto-Deployments)

### 2.1 Create a New GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **+** → **New repository**
3. Name it: `san-matias-website` (or your preferred name)
4. Set to **Public** or **Private**
5. **Do NOT** initialize with README
6. Click **Create repository**

### 2.2 Push Your Code

Open your terminal/command prompt in the project folder:

```bash
# Navigate to your project
cd "C:\Users\acsolomon\Downloads\Multi-page Catholic Website UI"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - San Matias Apostol Website"

# Add remote repository (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/san-matias-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🌐 Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Website (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. **Sign up** or **Log in**
3. Click **"Add New..."** → **"Project"**
4. **Import Git Repository**
   - Select your GitHub repository
   - Vercel will auto-detect **Vite** framework
5. **Configure Project**
   ```
   Framework Preset: Vite
   Root Directory: ./
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```
6. Click **"Deploy"**
7. Wait for deployment (~1-2 minutes)
8. Your site is now live! 🎉

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from your project folder
cd "C:\Users\acsolomon\Downloads\Multi-page Catholic Website UI"
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (select your account)
# - Link to existing project? N
# - Project name: san-matias-website
# - In which directory is your code? ./
# - Want to override settings? N
```

---

## ✅ Step 4: Verify Deployment

After deployment, your site will be available at:

```
https://your-project-name.vercel.app
```

### Test These Pages:

| Page | URL |
|------|-----|
| Home | `/` |
| Ang Kwento | `/kwento` |
| Tradisyon | `/tradisyon` |
| Fiesta | `/fiesta` |
| Panalangin | `/panalangin` |
| Community | `/community` |
| Gallery | `/gallery` |
| **Admin Panel** | `/admin` |

### Admin Login:
- **Password:** `Passis Matias321`

---

## 🔄 Step 5: Set Up Automatic Deployments

Once connected to GitHub, every time you push changes:

```bash
git add .
git commit -m "Update content"
git push
```

Vercel will **automatically**:
1. Detect the new commit
2. Build your project
3. Deploy the changes
4. Update your live site

---

## 💾 Step 6: Backup & Restore Configuration

### Export Your Config (JSON)

1. Go to `/admin` on your deployed site
2. Click the **green download button** (bottom-right)
3. A JSON file will download: `san-matias-config-YYYY-MM-DD.json`

### Import Your Config (JSON)

1. Go to `/admin` on your deployed site
2. Click the **blue upload button** (bottom-right)
3. Select your exported JSON file
4. Page will reload with imported settings

### What's Included in JSON Export:

```json
{
  "siteName": "San Matias Apostol",
  "tagline": "...",
  "hero": { ... },
  "about": { ... },
  "story": { ... },
  "traditions": [ ... ],
  "fiesta": { ... },
  "prayers": { ... },
  "contact": { ... },
  "socialMedia": { ... },
  "announcement": { ... },
  "seo": { ... },
  "pageImages": {
    "heroBackground": "...",
    "angKwentoHero": "...",
    ... (22 total images)
  }
}
```

---

## ☁️ Step 7: Set Up JSONBin Cloud Storage (Recommended)

JSONBin allows multiple admins to share and sync configuration across devices.

### 7.1 Create a JSONBin Account

1. Go to [jsonbin.io](https://jsonbin.io)
2. Click **"Sign Up"** or **"Login with GitHub"**
3. Free tier includes:
   - 10 bins
   - 25 requests/day
   - 150KB per bin

### 7.2 Get Your API Key

1. After logging in, go to [jsonbin.io/api-keys](https://jsonbin.io/api-keys)
2. Click **"Create a New X-Master-Key"**
3. Copy your API key (starts with `$2a$10$...`)
4. **Important:** Keep this key secure!

### 7.3 Configure JSONBin in Admin Panel

1. Go to your site: `https://your-project.vercel.app/admin`
2. Login with password: `Passis Matias321`
3. Click **"JSONBin"** in the sidebar
4. Enter your **API Key** in the field provided
5. Click **"Create New Bin"** button
6. Your **Bin ID** will be automatically filled
7. Enable **"Enable JSONBin Sync"** toggle

### 7.4 Share with Other Admins

To allow other admins to access the same config:

1. Share these two values with them:
   - **Bin ID** (e.g., `65f4d3...`)
   - **API Key** (from step 7.2)

2. They enter these in their Admin Panel → JSONBin section

### 7.5 JSONBin Features

| Feature | Description |
|---------|-------------|
| **Auto-Sync** | When enabled, every save uploads to cloud |
| **Upload to Cloud** | Manually push config to JSONBin |
| **Download from Cloud** | Pull latest config from JSONBin |
| **View Online** | Click "Buksa sa JSONBin.io" to edit in browser |
| **Version History** | JSONBin keeps versions of your data |

### 7.6 Sync Flow

```
┌─────────────┐
│  Admin 1   │
│  (Device A) │
└──────┬──────┘
       │ Save
       ↓
┌─────────────────┐
│   JSONBin.io    │
│   (Cloud Storage)│
└──────┬──────────┘
       │
       ↓
┌─────────────┐     ┌─────────────┐
│  Admin 2   │     │  Admin 3   │
│  (Device B) │     │  (Device C) │
└─────────────┘     └─────────────┘
```

### 7.7 Best Practices

- ✅ **Auto-sync ON** - Always keep config in sync
- ✅ **Test Connection** - Verify credentials before enabling
- ✅ **Share Securely** - Only share Bin ID with trusted admins
- ✅ **Regular Backups** - Also use JSON export as backup
- ⚠️ **Rate Limits** - Free tier: 25 requests/day (plenty for normal use)

---

## 🛡️ Step 8: Secure Your Admin Panel (Optional)

To prevent unauthorized access, consider:

1. **Change the admin password** in `src/app/lib/ConfigContext.tsx`:
   ```typescript
   const login = (password: string): boolean => {
     if (password === "YOUR_NEW_PASSWORD_HERE") {
   ```

2. **Add environment variables** in Vercel:
   - Go to Project Settings → Environment Variables
   - Add: `ADMIN_PASSWORD` = `your-secure-password`
   - Update code to use `process.env.ADMIN_PASSWORD`

---

## 📊 Step 9: Monitor Your Deployment

### Vercel Dashboard Features:

- **Analytics:** See visitor stats
- **Deployments:** View deployment history
- **Logs:** Check for errors
- **Domains:** Add custom domain (e.g., `sanmatias.yourdomain.com`)

### Add Custom Domain:

1. Go to **Settings** → **Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `sanmatias-parish.com`)
4. Follow DNS instructions provided by Vercel

---

## 🐛 Common Issues & Solutions

### Issue 1: Build Fails

```
Error: Cannot find module 'react'
```

**Solution:**
```bash
npm install
npm run build
```

### Issue 2: Images Not Loading After Deployment

**Solution:**
- Check if images are using HTTPS URLs
- For localStorage images, re-upload via Admin Panel on deployed site

### Issue 3: Routes Return 404

**Solution:**
- Verify `vercel.json` has the correct rewrites configuration
- The file should auto-redirect all routes to `index.html`

### Issue 4: Admin Panel Not Saving Changes

**Solution:**
- Check browser console for errors
- Clear browser cache/localStorage
- Ensure cookies/storage are enabled

---

## 📝 Post-Deployment Checklist

- [ ] Site loads correctly at the Vercel URL
- [ ] All navigation links work
- [ ] Admin panel is accessible
- [ ] Can edit and save configuration
- [ ] JSONBin cloud storage configured
- [ ] JSONBin sync working
- [ ] JSON export/import works
- [ ] Images load correctly
- [ ] Gallery upload works
- [ ] Test on mobile device
- [ ] Set up custom domain (optional)
- [ ] Add analytics (optional)

---

## 🎉 You're Live!

Your San Matias Apostol website is now deployed and accessible worldwide!

**Admin URL:** `https://your-project.vercel.app/admin`
**Password:** `Passis Matias321`

---

## 📞 Need Help?

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Vite Docs:** [vitejs.dev](https://vitejs.dev)
- **React Router Docs:** [reactrouter.com](https://reactrouter.com)

---

*Made with ❤️ for the San Matias Apostol Community*
