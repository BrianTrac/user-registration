# Railway + GitHub Actions Setup Reference

Quick reference for Railway deployment with GitHub Actions CI/CD.

## 📋 Required GitHub Secrets

Add these in: `Settings` → `Secrets and variables` → `Actions` → `New repository secret`

| Secret Name                   | Description            | How to Get                                                        |
| ----------------------------- | ---------------------- | ----------------------------------------------------------------- |
| `RAILWAY_TOKEN`               | Railway API token      | Railway Dashboard → Account Settings → Tokens → Create Token      |
| `RAILWAY_BACKEND_SERVICE_ID`  | Backend service UUID   | `cd backend && railway status` (after `railway link`)             |
| `RAILWAY_FRONTEND_SERVICE_ID` | Frontend service UUID  | `cd frontend && railway status` (after `railway link`)            |
| `VITE_API_URL`                | Backend production URL | Railway Backend Service → Settings → Networking → Generate Domain |

## 🔧 Getting Service IDs

```powershell
# Install Railway CLI globally
npm install -g @railway/cli

# Login to Railway
railway login

# Link and get Backend Service ID
cd d:\KHTN\WebNC\user-registration\backend
railway link
railway status
# Copy "Service ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"

# Link and get Frontend Service ID
cd ..\frontend
railway link
railway status
# Copy "Service ID: yyyyyyyy-yyyy-yyyy-yyyy-yyyyyyyyyyyy"
```

## 🚀 Workflow Triggers

### Backend Deploy (`.github/workflows/backend-deploy.yml`)

Triggers on:

- Push to `main` branch
- Changes in `backend/**` files
- Changes in workflow file itself

### Frontend Deploy (`.github/workflows/frontend-deploy.yml`)

Triggers on:

- Push to `main` branch
- Changes in `frontend/**` files
- Changes in workflow file itself

## 📦 Service Configuration

### Backend Service

**Railway Dashboard Settings:**

- Root Directory: `backend`
- Build Command: `npm install && npm run build`
- Start Command: `npm run start:prod`
- Port: `5000` (auto-detected from `process.env.PORT`)

**Environment Variables:**

```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend.railway.app
```

### Frontend Service

**Railway Dashboard Settings:**

- Root Directory: `frontend`
- Builder: **Dockerfile**
- Dockerfile Path: `Dockerfile`

**Environment Variables:**

```env
VITE_API_URL=https://your-backend.railway.app
```

**Build Process:**

1. Railway uses `frontend/Dockerfile`
2. Multi-stage build: Node.js → nginx
3. Vite builds with `VITE_API_URL` from env
4. nginx serves static files on port 8080

## 🔄 Deploy Flow

```
Developer pushes to GitHub
         ↓
GitHub Actions triggered (path-based)
         ↓
   Backend changed?          Frontend changed?
         ↓                          ↓
   Backend workflow          Frontend workflow
         ↓                          ↓
   Build in GitHub           Build in GitHub
         ↓                          ↓
   Railway CLI deploy        Railway CLI deploy
         ↓                          ↓
   Railway rebuilds          Railway rebuilds with Docker
         ↓                          ↓
     Live in ~30s                Live in ~1min
```

## ✅ Verification Steps

### After Deployment

1. **Check GitHub Actions**

   - Go to: `Actions` tab
   - Verify workflow runs successfully
   - Check logs if failed

2. **Check Railway Dashboard**

   - Backend service: Status should be "Active"
   - Frontend service: Status should be "Active"
   - View logs for any errors

3. **Test Endpoints**

   ```powershell
   # Test backend
   curl https://your-backend.railway.app

   # Test frontend
   curl https://your-frontend.railway.app
   ```

4. **Test Full Flow**
   - Visit frontend URL
   - Navigate to Sign Up page
   - Register a test user
   - Verify success message

## 🐛 Common Issues

### Backend deploys but shows 500 errors

- Check Railway backend logs
- Verify `NODE_ENV=production`
- Ensure `dist` folder built correctly

### Frontend shows API errors

- Verify `VITE_API_URL` is correct
- Check backend CORS settings
- Ensure backend is running

### GitHub Actions fails

- Verify all 4 secrets are set correctly
- Check Railway token hasn't expired
- Ensure service IDs are correct

### Docker build fails

- Verify `frontend/Dockerfile` exists
- Check `frontend/nginx.conf` exists
- View Railway build logs

## 📊 Monitoring

### GitHub Actions

- **Status**: Repository → Actions tab
- **Logs**: Click workflow run → Click job
- **Re-run**: Click "Re-run jobs" button

### Railway

- **Status**: Dashboard → Service → Deployments tab
- **Logs**: Click deployment → View Logs
- **Metrics**: Service → Metrics tab

## 💰 Cost Tracking

Free Tier: **$5 credit/month**

Typical usage:

- Backend: ~$1-1.50/month
- Frontend: ~$0.50-1/month
- **Total**: ~$2-2.50/month

Check usage: Railway Dashboard → Account Settings → Usage

## 🔗 Useful Links

- **Railway Dashboard**: https://railway.app/dashboard
- **Railway Docs**: https://docs.railway.app
- **Railway CLI**: https://docs.railway.app/develop/cli
- **GitHub Actions Docs**: https://docs.github.com/actions

---

**All set!** Every push to `main` will now automatically deploy your app to Railway. 🚀
