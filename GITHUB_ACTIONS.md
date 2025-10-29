# 🚀 GitHub Actions CI/CD - Railway Deployment

## ✅ What Has Been Set Up

Your project is configured with **automated CI/CD using GitHub Actions** to deploy both services to **Railway**.

### 📁 Files Created

```
user-registration/
├── .github/
│   ├── workflows/
│   │   ├── backend-deploy.yml   # ✅ Backend → Railway (Node.js)
│   │   └── frontend-deploy.yml  # ✅ Frontend → Railway (Docker)
│   └── RAILWAY_SETUP.md         # ✅ Technical reference
├── frontend/
│   ├── Dockerfile               # ✅ Frontend container config
│   └── nginx.conf               # ✅ SPA routing config
└── RAILWAY_QUICK_DEPLOY.md      # ✅ 10-min setup guide
```

### 🔄 How It Works

```
Developer                 GitHub                    Railway
   │                        │                         │
   ├──1. Push Code────────→ │                         │
   │                        │                         │
   │                        ├──2. Trigger Actions──→  │
   │                        │                         │
   │                        ├──3. Build & Test────→  │
   │                        │                         │
   │                        ├──4. Deploy Backend──→ Railway (Node.js)
   │                        │                         │
   │                        └──5. Deploy Frontend─→ Railway (Docker)
   │                                                  │
   └──────────6. Both Apps Live! ◄──────────────────┘
```

## 🎯 Quick Setup (3 Steps)

### 1️⃣ Deploy to Railway First

Before GitHub Actions can work, you need Railway services running:

**Quick Method**: Follow [RAILWAY_QUICK_DEPLOY.md](./RAILWAY_QUICK_DEPLOY.md) (10 minutes)

**Or Manual Setup**:

1. Visit [railway.app](https://railway.app) and login with GitHub
2. Create new project from your repo
3. Deploy backend service (Node.js runtime)
4. Deploy frontend service (Docker)
5. Generate domains for both services

### 2️⃣ Get Required Secrets

You need 4 GitHub Secrets. Use Railway CLI:

```powershell
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Get backend Service ID
cd backend
railway link
railway status
# Copy "Service ID"

# Get frontend Service ID
cd ../frontend
railway link
railway status
# Copy "Service ID"
```

**Required Secrets**:

- `RAILWAY_TOKEN` - From Railway Dashboard → Account → Tokens
- `RAILWAY_BACKEND_SERVICE_ID` - From backend `railway status`
- `RAILWAY_FRONTEND_SERVICE_ID` - From frontend `railway status`
- `VITE_API_URL` - Your backend Railway domain

### 3️⃣ Add GitHub Secrets

Go to: `https://github.com/YOUR_USERNAME/user-registration/settings/secrets/actions`

Click "**New repository secret**" for each:

| Secret Name                   | Example Value                                    |
| ----------------------------- | ------------------------------------------------ |
| `RAILWAY_TOKEN`               | `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`           |
| `RAILWAY_BACKEND_SERVICE_ID`  | `aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa`           |
| `RAILWAY_FRONTEND_SERVICE_ID` | `bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb`           |
| `VITE_API_URL`                | `https://backend-production-xxxx.up.railway.app` |

**That's it!** Push to `main` branch and GitHub Actions will auto-deploy.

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

View both services:

- Backend deployment status & logs
- Frontend deployment status & logs

## 🎉 After Successful Deployment

Your app will be live at:

- **Frontend**: `https://frontend-production-xxxx.railway.app`
- **Backend**: `https://backend-production-xxxx.railway.app`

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

- Push to `main` branch (only if `backend/**` files changed)
- Changes to workflow file itself
- Manual trigger

**Jobs:**

1. **Build & Deploy**
   - Checkout code
   - Setup Node.js 20
   - Install dependencies
   - Build NestJS app
   - Deploy to Railway using Railway CLI

**Deployment Command:**

```bash
railway up --service ${{ secrets.RAILWAY_BACKEND_SERVICE_ID }}
```

### Frontend Workflow (`frontend-deploy.yml`)

**Triggers:**

- Push to `main` branch (only if `frontend/**` files changed)
- Changes to workflow file itself
- Manual trigger

**Jobs:**

1. **Build & Deploy**
   - Checkout code
   - Setup Node.js 20
   - Install dependencies
   - Build Vite app with `VITE_API_URL`
   - Deploy to Railway using Railway CLI (Docker build)

**Deployment Command:**

```bash
railway up --service ${{ secrets.RAILWAY_FRONTEND_SERVICE_ID }}
```

**Note**: Frontend uses `frontend/Dockerfile` for containerized deployment with nginx.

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

✅ **Automated Deployment** - Push to `main` = automatic deploy  
✅ **Path-Based Triggers** - Only deploys changed service  
✅ **Unified Platform** - Both services on Railway  
✅ **Docker Support** - Frontend containerized with nginx  
✅ **Version Control** - Every deployment tracked in GitHub  
✅ **Rollback Ready** - Easy to revert to previous commits  
✅ **Free Tier Friendly** - Both services fit in Railway's $5/month credit

## 📚 Documentation

| Document                                               | Purpose                          |
| ------------------------------------------------------ | -------------------------------- |
| [RAILWAY_QUICK_DEPLOY.md](./RAILWAY_QUICK_DEPLOY.md)   | 10-minute deployment guide       |
| [DEPLOYMENT.md](./DEPLOYMENT.md)                       | Comprehensive deployment details |
| [.github/RAILWAY_SETUP.md](./.github/RAILWAY_SETUP.md) | Technical reference & secrets    |
| [QUICK_START.md](./QUICK_START.md)                     | Local development setup          |
| [README.md](./README.md)                               | Project overview                 |

## 🆘 Troubleshooting

### Quick Fixes

**Workflows not running?**

- Verify `.github/workflows/` files exist
- Check you pushed to `main` branch
- Ensure GitHub Actions is enabled: `Settings → Actions → Allow all actions`

**Backend deployment fails?**

- Check `RAILWAY_TOKEN` is valid
- Verify `RAILWAY_BACKEND_SERVICE_ID` matches Railway dashboard
- View logs: GitHub Actions → Click failed workflow → View details
- Check Railway backend logs for errors

**Frontend deployment fails?**

- Verify `frontend/Dockerfile` exists
- Check `frontend/nginx.conf` exists
- Ensure `VITE_API_URL` secret is set correctly
- View Railway frontend build logs

**CORS errors after deployment?**

- Verify backend has `FRONTEND_URL` environment variable
- Check CORS configuration in `backend/src/main.ts`
- Ensure URLs don't have trailing slashes

**Build errors?**

- Check Node.js version matches (v20)
- Verify `package-lock.json` exists in both folders
- Clear Railway cache: Redeploy from Railway dashboard

### Detailed Troubleshooting

See [RAILWAY_SETUP.md - Common Issues](./.github/RAILWAY_SETUP.md#-common-issues)

## 🎓 What You've Learned

By setting up this project, you now know how to:

- ✅ Create GitHub Actions workflows with path-based triggers
- ✅ Configure CI/CD pipelines for Railway
- ✅ Deploy Node.js backend to Railway
- ✅ Deploy React frontend to Railway using Docker
- ✅ Manage GitHub Secrets securely
- ✅ Automate deployments on git push
- ✅ Monitor deployments via GitHub Actions & Railway
- ✅ Handle environment variables across platforms

## 🚀 Next Steps

1. **Deploy Now** ⚡

   - Follow [RAILWAY_QUICK_DEPLOY.md](./RAILWAY_QUICK_DEPLOY.md)
   - Get your app live in 10 minutes!

2. **Add Features** 🎨

   - Every push to `main` auto-deploys
   - Test in production safely
   - Monitor via GitHub Actions

3. **Advanced Setup** (Optional) 🔧
   - Setup staging environment (separate Railway project)
   - Add automated tests to workflows
   - Implement deployment notifications (Discord/Slack)
   - Add database to Railway project

---

## 📝 Quick Reference Card

```bash
# Local Development
cd backend && npm run start:dev   # Backend on :5000
cd frontend && npm run dev        # Frontend on :5173

# Deploy to Production
git add .
git commit -m "Add feature"
git push origin main              # ← Auto-deploys via GitHub Actions!

# View Deployment Status
# → GitHub → Actions tab
# → Railway → Dashboard

# Manual Deploy (if needed)
cd backend && railway up
cd frontend && railway up

# View Logs
# → GitHub Actions → Click workflow run → View logs
# → Railway → Service → Deployments → View Logs
```

---

**Ready to setup GitHub Actions?**

1. Deploy to Railway first: [RAILWAY_QUICK_DEPLOY.md](./RAILWAY_QUICK_DEPLOY.md)
2. Get your secrets ready: [RAILWAY_SETUP.md](./.github/RAILWAY_SETUP.md)
3. Add secrets to GitHub and push!

**Happy deploying!** 🎉🚀
