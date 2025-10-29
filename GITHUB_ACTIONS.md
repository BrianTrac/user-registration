# 🚀 GitHub Actions Deployment - Complete Guide

## ✅ What Has Been Set Up

Your project is now configured with **automated CI/CD using GitHub Actions**. Here's what's ready:

### 📁 Files Created

```
user-registration/
├── .github/
│   ├── workflows/
│   │   ├── backend-deploy.yml   # ✅ Backend deployment workflow
│   │   └── frontend-deploy.yml  # ✅ Frontend deployment workflow
│   └── SETUP.md                 # ✅ Quick setup guide
└── DEPLOYMENT.md                # ✅ Complete deployment guide
```

### 🔄 How It Works

```
Developer                 GitHub                    Cloud
   │                        │                         │
   ├──1. Push Code────────→ │                         │
   │                        │                         │
   │                        ├──2. Trigger Actions──→  │
   │                        │                         │
   │                        ├──3. Build & Test────→  │
   │                        │                         │
   │                        ├──4. Deploy Backend──→ Railway
   │                        │                         │
   │                        └──5. Deploy Frontend─→ Vercel
   │                                                  │
   └──────────6. App Live! ◄───────────────────────┘
```

## 🎯 To Complete Deployment, Follow These Steps:

### 1️⃣ Create GitHub Repository

```bash
cd d:\KHTN\WebNC\user-registration
git init
git add .
git commit -m "Initial commit with GitHub Actions"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/user-registration.git
git push -u origin main
```

### 2️⃣ Setup Railway (Backend Hosting)

1. Visit [railway.app](https://railway.app)
2. Sign in with GitHub
3. Create new project from your repo
4. Configure backend settings
5. Get Railway Token and Service ID

**Detailed instructions**: See [DEPLOYMENT.md](./DEPLOYMENT.md#step-2-backend-deployment-railway--github-actions)

### 3️⃣ Setup Vercel (Frontend Hosting)

1. Visit [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Import your repository
4. Configure frontend settings
5. Get Vercel Token and Project IDs

**Detailed instructions**: See [DEPLOYMENT.md](./DEPLOYMENT.md#step-3-frontend-deployment-vercel--github-actions)

### 4️⃣ Add GitHub Secrets

Go to: `GitHub Repository → Settings → Secrets and variables → Actions`

Add these 6 secrets:

- `RAILWAY_TOKEN`
- `RAILWAY_SERVICE_ID`
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `VITE_API_URL`

**Detailed instructions**: See [DEPLOYMENT.md](./DEPLOYMENT.md#step-4-configure-github-secrets)

### 5️⃣ Push and Deploy

```bash
git push origin main
```

GitHub Actions will automatically:

- ✅ Test your code
- ✅ Build both applications
- ✅ Deploy backend to Railway
- ✅ Deploy frontend to Vercel

## 📊 Monitor Your Deployment

### GitHub Actions Dashboard

```
https://github.com/YOUR_USERNAME/user-registration/actions
```

You'll see:

- ✅ Green checkmarks when successful
- ❌ Red X if something fails
- 📝 Detailed logs for debugging

### Railway Dashboard

```
https://railway.app/dashboard
```

### Vercel Dashboard

```
https://vercel.com/dashboard
```

## 🎉 After Successful Deployment

Your app will be live at:

- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.railway.app`

### Test Your App

1. Visit your frontend URL
2. Go to Sign Up page
3. Register with:
   - Email: `test@example.com`
   - Password: `Test@123456`
4. See success message!

## 🔧 Workflow Features

### Backend Workflow (`backend-deploy.yml`)

**Triggers:**

- Push to `main` branch (if backend files changed)
- Pull requests
- Manual trigger

**Jobs:**

1. **Test** - Install dependencies and build
2. **Deploy** - Deploy to Railway (only on push to main)

### Frontend Workflow (`frontend-deploy.yml`)

**Triggers:**

- Push to `main` branch (if frontend files changed)
- Pull requests
- Manual trigger

**Jobs:**

1. **Test** - Install dependencies and build
2. **Deploy** - Deploy to Vercel (only on push to main)

## 💡 Development Workflow

### Normal Development:

```bash
# 1. Make changes
# 2. Test locally
npm run dev

# 3. Commit changes
git add .
git commit -m "Add new feature"

# 4. Push to GitHub
git push origin main

# 5. GitHub Actions automatically deploys!
# 6. Check Actions tab for status
```

### Manual Deployment:

```
1. Go to GitHub → Actions tab
2. Select workflow (Backend or Frontend)
3. Click "Run workflow"
4. Select branch: main
5. Click "Run workflow" button
```

## 🎯 Benefits of This Setup

✅ **Automated Deployment** - No manual deployment steps
✅ **Continuous Integration** - Automatic testing on every push
✅ **Continuous Delivery** - Automatic deployment when tests pass
✅ **Version Control** - Every deployment tracked in GitHub
✅ **Rollback Ready** - Easy to revert to previous versions
✅ **Team Friendly** - Multiple developers can push safely
✅ **Cost Effective** - Free for most projects

## 📚 Documentation

| Document                               | Purpose                                |
| -------------------------------------- | -------------------------------------- |
| [DEPLOYMENT.md](./DEPLOYMENT.md)       | Complete step-by-step deployment guide |
| [.github/SETUP.md](./.github/SETUP.md) | Quick 5-step setup reference           |
| [QUICK_START.md](./QUICK_START.md)     | Local development setup                |
| [README.md](./README.md)               | Project overview                       |

## 🆘 Need Help?

### Quick Troubleshooting

**Workflows not running?**

- Check `.github/workflows/` files exist
- Verify you pushed to `main` branch
- Check GitHub Actions is enabled in repo settings

**Deployment fails?**

- Check GitHub Secrets are set correctly
- View logs in Actions tab
- Verify Railway/Vercel services are active

**Build errors?**

- Check Node.js version (should be 20)
- Verify package-lock.json exists
- Check environment variables

### Full Troubleshooting Guide

See [DEPLOYMENT.md - Troubleshooting](./DEPLOYMENT.md#troubleshooting)

## 🎓 What You've Learned

By setting up this project, you now know how to:

- ✅ Create GitHub Actions workflows
- ✅ Configure CI/CD pipelines
- ✅ Deploy to Railway (backend)
- ✅ Deploy to Vercel (frontend)
- ✅ Manage GitHub Secrets
- ✅ Automate testing and deployment
- ✅ Monitor deployments
- ✅ Handle environment variables

## 🚀 Next Steps

1. **Deploy Now**

   - Follow the 5 steps above
   - Get your app live in minutes!

2. **Add Features**

   - Every push auto-deploys
   - Test in production safely

3. **Advanced Setup** (Optional)
   - Add automated tests
   - Setup staging environment
   - Add deployment notifications
   - Implement blue-green deployment

---

## 📝 Quick Reference Card

```bash
# Local Development
npm run dev              # Start local server

# Deploy to Production
git add .
git commit -m "message"
git push origin main     # Auto-deploys via GitHub Actions!

# View Deployment Status
# → Go to GitHub Actions tab

# Manual Deploy
# → GitHub → Actions → Select workflow → Run workflow
```

---

**Ready to deploy?** Follow the [5 steps above](#-to-complete-deployment-follow-these-steps) or check the detailed [DEPLOYMENT.md](./DEPLOYMENT.md) guide!

**Happy deploying!** 🎉🚀
