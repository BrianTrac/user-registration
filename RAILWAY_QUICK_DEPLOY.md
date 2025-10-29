# 🚀 Railway Deployment - Complete Guide

Deploy both frontend and backend to Railway in 10 minutes!

## 📁 Step 1: Commit Files to Git

First, ensure all Railway-specific files are committed:

```bash
cd d:\KHTN\WebNC\user-registration
git add .
git commit -m "Add Railway deployment configuration"
git push origin main
```

## 🔐 Step 2: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click "**Login with GitHub**"
3. Authorize Railway
4. You get **$5 free credit/month** (no credit card required)

## 🚂 Step 3: Deploy Backend

### 3.1 Create Backend Service

1. Go to Railway Dashboard
2. Click "**New Project**"
3. Select "**Deploy from GitHub repo**"
4. Choose your `user-registration` repository
5. Railway detects both frontend and backend

6. Configure Backend:
   - Service Name: `backend`
   - Root Directory: `backend`
   - Build Command: (auto-detected) `npm install && npm run build`
   - Start Command: (auto-detected) `npm run start:prod`

### 3.2 Add Backend Variables

In Backend Service → **Variables** tab:

```env
NODE_ENV=production
PORT=5000
```

Save and Railway will auto-deploy.

### 3.3 Get Backend URL

After deployment completes (1-2 min):

1. Click on backend service
2. Go to "**Settings**" → "**Networking**"
3. Click "**Generate Domain**"
4. Copy your URL: `https://backend-production-xxxx.up.railway.app`
5. **Save this URL!** You'll need it for frontend.

## 🎨 Step 4: Deploy Frontend

### 4.1 Create Frontend Service

1. In same Railway project, click "**New Service**"
2. Select "**GitHub Repo**" → Choose same repo
3. Configure Frontend:
   - Service Name: `frontend`
   - Root Directory: `frontend`

### 4.2 Configure Docker Build

In Frontend Service → **Settings**:

1. Scroll to "**Build**"
2. Builder: Select "**Dockerfile**"
3. Dockerfile Path: `Dockerfile` (Railway auto-detects in frontend/ directory)
4. **Save Changes**

### 4.3 Add Frontend Variables

In Frontend Service → **Variables** tab:

```env
VITE_API_URL=https://your-backend-url.railway.app
```

Replace with your actual backend URL from Step 3.3.

### 4.4 Generate Frontend Domain

1. Go to Frontend Service → **Settings** → "**Networking**"
2. Click "**Generate Domain**"
3. Your app will be at: `https://frontend-production-yyyy.up.railway.app`

Railway will automatically build and deploy using Docker.

## 🔗 Step 5: Connect Frontend & Backend

### 5.1 Update Backend CORS

Go to Backend Service → **Variables** and add:

```env
FRONTEND_URL=https://your-frontend-url.railway.app
```

Replace with your frontend URL from Step 4.4.

Backend will auto-redeploy with new CORS settings (30 seconds).

### 5.2 Test Your App!

Visit your frontend URL: `https://frontend-production-yyyy.railway.app`

1. Go to Sign Up page
2. Register with: `test@example.com` / `Test@123456`
3. You should see success!

## 🤖 Step 6: Setup GitHub Actions (Auto-Deploy)

### 6.1 Get Railway Token

1. Railway Dashboard → Click your avatar (top right)
2. **Account Settings** → "**Tokens**"
3. Click "**Create Token**"
4. Name: `GitHub Actions`
5. Copy the token (save it!)

### 6.2 Get Service IDs

Install Railway CLI:

```powershell
npm install -g @railway/cli
```

Login and link services:

```powershell
# Login
railway login

# Get Backend Service ID
cd backend
railway link
railway status
# Copy "Service ID"

# Get Frontend Service ID
cd ../frontend
railway link
railway status
# Copy "Service ID"
```

### 6.3 Add GitHub Secrets

Go to: `https://github.com/YOUR_USERNAME/user-registration/settings/secrets/actions`

Add these secrets:

| Secret Name                   | Value               | Where to Get |
| ----------------------------- | ------------------- | ------------ |
| `RAILWAY_TOKEN`               | Your Railway token  | Step 6.1     |
| `RAILWAY_BACKEND_SERVICE_ID`  | Backend service ID  | Step 6.2     |
| `RAILWAY_FRONTEND_SERVICE_ID` | Frontend service ID | Step 6.2     |
| `VITE_API_URL`                | Backend URL         | Step 3.3     |

### 6.4 Trigger Auto-Deploy

Now every push to `main` branch will auto-deploy!

```bash
git add .
git commit -m "Setup complete"
git push origin main
```

Watch deployment: `https://github.com/YOUR_USERNAME/user-registration/actions`

## ✅ Verify Everything Works

### Check Backend

Visit: `https://your-backend.railway.app`

### Check Frontend

Visit: `https://your-frontend.railway.app`

### Test Registration

1. Click "Sign Up"
2. Enter valid credentials
3. Should see success message!

## 🎯 Summary

You now have:

✅ **Backend** running on Railway  
✅ **Frontend** running on Railway  
✅ **Auto-deploy** via GitHub Actions  
✅ **Free hosting** ($5 credit/month)

Every push to `main` = automatic deployment! 🚀

## 💡 Common Issues

### Frontend not building?

- Check `frontend/Dockerfile` exists
- Check `frontend/nginx.conf` exists
- View build logs in Railway dashboard

### CORS errors?

- Verify `FRONTEND_URL` in backend variables
- Ensure URLs match exactly (no trailing slash)
- Redeploy backend after changing variables

### Can't access backend?

- Check backend is running in Railway dashboard
- Verify domain is generated
- Check build logs for errors

## 📊 Monitoring

### Railway Dashboard

- View logs: Service → **Deployments** → Click deployment → **View Logs**
- Check metrics: Service → **Metrics** tab
- View build: Service → **Deployments** tab

### GitHub Actions

- View workflows: Repository → **Actions** tab
- Check logs: Click on workflow run
- Rerun failed: Click "Re-run jobs"

## 💰 Cost

Railway Free Tier:

- **$5 credit per month**
- Each service uses credits based on usage
- Typical usage for this app: **$2-3/month**
- Sleeps after inactivity (wakes on request)

Both services should fit in free tier! 🎉

## 🚀 Next Steps

1. **Custom Domain** (Optional)

   - Go to Service → Settings → Networking
   - Add custom domain
   - Follow DNS instructions

2. **Environment Separation**

   - Create staging environment
   - Use different Railway projects

3. **Monitoring**
   - Add uptime monitoring (uptimerobot.com)
   - Setup error tracking (sentry.io)

---

**Your app is now live on Railway with automated GitHub Actions deployment!** 🎉

Every code push automatically deploys to production. Check the Actions tab to watch it happen!
