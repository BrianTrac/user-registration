# GitHub Actions Setup Guide

Quick reference for setting up automated deployment with GitHub Actions.

## 🚀 Quick Setup (5 Steps)

### Step 1: Push to GitHub

```bash
cd d:\KHTN\WebNC\user-registration
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/user-registration.git
git push -u origin main
```

### Step 2: Setup Railway

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Configure:
   - Root Directory: `backend`
   - Environment variables:
     ```
     NODE_ENV=production
     PORT=5000
     FRONTEND_URL=https://your-app.vercel.app
     ```
5. Get your Railway token:
   - Account Settings → Tokens → Create Token
6. Get your service ID:
   ```bash
   npm install -g @railway/cli
   railway login
   cd backend
   railway link
   railway status  # Copy the service ID
   ```

### Step 3: Setup Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New..." → "Project"
3. Import your repository
4. Configure:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variable:
   ```
   VITE_API_URL=https://your-backend.railway.app
   ```
6. Get Vercel token:
   - Account Settings → Tokens → Create Token
7. Get project IDs:
   ```bash
   npm install -g vercel
   vercel login
   cd frontend
   vercel link
   cat .vercel/project.json  # Copy orgId and projectId
   ```

### Step 4: Add GitHub Secrets

Go to: `https://github.com/YOUR_USERNAME/user-registration/settings/secrets/actions`

Add these secrets:

#### Backend Secrets:

- `RAILWAY_TOKEN` - From Railway (Step 2.5)
- `RAILWAY_SERVICE_ID` - From Railway (Step 2.6)

#### Frontend Secrets:

- `VERCEL_TOKEN` - From Vercel (Step 3.6)
- `VERCEL_ORG_ID` - From .vercel/project.json
- `VERCEL_PROJECT_ID` - From .vercel/project.json
- `VITE_API_URL` - Your Railway backend URL

### Step 5: Trigger Deployment

```bash
# The workflows are already in your repo (.github/workflows/)
# Just push to trigger deployment
git add .
git commit -m "Setup GitHub Actions"
git push origin main
```

## 📊 Monitor Deployment

1. Go to your repository on GitHub
2. Click "Actions" tab
3. Watch the workflows run
4. ✅ Both should turn green when successful

## 🔍 Verify Deployment

- **Backend**: Visit your Railway URL
- **Frontend**: Visit your Vercel URL
- **Test**: Try registering a user

## 🛠️ Troubleshooting

### Secrets Not Working

- Check secret names match exactly (case-sensitive)
- No spaces in secret values
- Redeploy after adding secrets

### Build Fails

- Check Node.js version (should be 20)
- Verify package-lock.json exists
- Check build logs in Actions tab

### Railway Deployment Fails

- Verify RAILWAY_TOKEN is correct
- Check RAILWAY_SERVICE_ID is correct
- View Railway logs for errors

### Vercel Deployment Fails

- Verify all Vercel secrets are correct
- Check VITE_API_URL is set
- View Vercel logs for errors

## 📝 Quick Reference

### GitHub Secrets Needed:

```
RAILWAY_TOKEN=your_railway_token
RAILWAY_SERVICE_ID=your_service_id
VERCEL_TOKEN=your_vercel_token
VERCEL_ORG_ID=your_org_id
VERCEL_PROJECT_ID=your_project_id
VITE_API_URL=https://your-backend.railway.app
```

### Workflow Triggers:

- Push to `main` branch
- Pull request to `main` branch
- Manual trigger (workflow_dispatch)

### Workflow Paths:

- Backend: `.github/workflows/backend-deploy.yml`
- Frontend: `.github/workflows/frontend-deploy.yml`

## 🎯 Expected Outcome

After successful setup:

1. ✅ Push code to GitHub
2. ✅ GitHub Actions automatically builds
3. ✅ Automatically deploys to Railway & Vercel
4. ✅ Your app is live!

---

**That's it!** Your CI/CD pipeline is ready. Every push to main will auto-deploy both frontend and backend. 🚀
