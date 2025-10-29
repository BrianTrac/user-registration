# Deployment Guide - Railway (Full-Stack)

> **⚡ Quick Start**: For a streamlined 10-minute deployment guide, see [RAILWAY_QUICK_DEPLOY.md](./RAILWAY_QUICK_DEPLOY.md)

This comprehensive guide shows how to deploy **both frontend and backend** to **Railway** using automated **GitHub Actions** CI/CD.

## 🎯 Why Railway?

✅ **100% Free Tier** - $5 free credit per month  
✅ **Hosts Both Apps** - Backend + Frontend in one platform  
✅ **Simple Setup** - No complex configuration  
✅ **Auto HTTPS** - Free SSL certificates  
✅ **GitHub Integration** - Auto-deploy on push

---

## 📋 Pre-Deployment Checklist

- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Railway account created (free)
- [ ] GitHub Secrets configured

---

## 🏗️ Architecture Overview

```
GitHub Repository
       ↓
GitHub Actions (CI/CD)
       ↓
    Railway Platform
       ↓
   ├── Backend Service (NestJS on port 5000)
   └── Frontend Service (Vite static files)
```

Both services hosted on Railway, communicating internally.

---

## 📦 Step 1: Prepare Your Repository

### 1.1 Create GitHub Repository

```bash
cd d:\KHTN\WebNC\user-registration
git init
git add .
git commit -m "Initial commit: User registration system"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/user-registration.git
git push -u origin main
```

### 1.2 Repository Structure

Your repository should have:

```
user-registration/
├── .github/
│   └── workflows/
│       ├── backend-deploy.yml
│       └── frontend-deploy.yml
├── backend/
│   ├── src/
│   ├── package.json
│   └── ...
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
└── README.md
```

---

## 🔧 Step 2: Setup Railway Account

### 2.1 Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click "Login with GitHub"
3. Authorize Railway to access your GitHub account
4. You'll get **$5 free credit per month** (no credit card required initially)

### 2.2 Create New Project

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `user-registration` repository
4. Railway will scan your repository

---

## 🚀 Step 3: Deploy Backend Service

### 3.1 Create Backend Service

1. In your Railway project, click "New Service"
2. Select "GitHub Repo" → Choose your repo
3. Configure:

   - **Service Name**: `backend`
   - **Root Directory**: `backend`
   - **Start Command**: Leave empty (Railway auto-detects)

4. Railway will automatically detect:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start:prod`

### 3.2 Add Backend Environment Variables

In Railway Dashboard → Backend Service → Variables:

```env
NODE_ENV=production
PORT=5000
```

**Note:** We'll add `FRONTEND_URL` after deploying the frontend.

### 3.3 Deploy Backend

1. Railway will automatically deploy
2. Wait for deployment to complete (1-2 minutes)
3. You'll get a URL like: `https://backend-production-xxxx.up.railway.app`
4. **Copy this URL** - you'll need it for the frontend

### 3.4 Test Backend

Visit your backend URL:

```
https://backend-production-xxxx.up.railway.app
```

You should see the NestJS response or be able to test the API.

---

## 🎨 Step 4: Deploy Frontend Service

### 4.1 Add Nginx Configuration for Frontend

Create `frontend/nginx.conf`:

```nginx
server {
    listen 8080;
    server_name _;
    root /app/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 4.2 Add Dockerfile for Frontend

Create `frontend/Dockerfile`:

```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the app
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=builder /app/dist /app/dist

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
```

### 4.3 Create Frontend Service in Railway

1. In Railway project, click "New Service"
2. Select "GitHub Repo" → Choose same repo
3. Configure:
   - **Service Name**: `frontend`
   - **Root Directory**: `frontend`

### 4.4 Configure Frontend Build

In Railway Dashboard → Frontend Service → Settings:

- **Builder**: Dockerfile
- **Dockerfile Path**: `frontend/Dockerfile`
- **Port**: `8080`

### 4.5 Add Frontend Environment Variables

In Railway Dashboard → Frontend Service → Variables:

```env
VITE_API_URL=https://your-backend-url.railway.app
```

Replace `your-backend-url.railway.app` with your actual backend URL from Step 3.3.

### 4.6 Deploy Frontend

1. Click "Deploy"
2. Railway will build using Docker
3. Wait for deployment (2-3 minutes)
4. You'll get a URL like: `https://frontend-production-yyyy.up.railway.app`

---

## 🔗 Step 5: Connect Services

### 5.1 Update Backend CORS

Go to Backend Service → Variables and add:

```env
FRONTEND_URL=https://your-frontend-url.railway.app
```

Replace with your actual frontend URL from Step 4.6.

### 5.2 Redeploy Backend

Backend will automatically redeploy with new CORS settings.

---

## 🔐 Step 6: Setup GitHub Actions

### 6.1 Get Railway Tokens

1. Go to Railway Dashboard
2. Click on your profile (top right)
3. Settings → Tokens
4. Click "Create Token"
5. Name it: `GitHub Actions`
6. Copy the token (save it securely!)

### 6.2 Get Service IDs

For **Backend**:

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link to backend service
cd backend
railway link

# Get service ID
railway status
```

Copy the **Service ID** - looks like: `abc123-def456-ghi789`

For **Frontend**:

```bash
# Link to frontend service
cd ../frontend
railway link

# Get service ID
railway status
```

Copy this **Service ID** as well.

### 6.3 Add GitHub Secrets

Go to: `https://github.com/YOUR_USERNAME/user-registration/settings/secrets/actions`

Click "New repository secret" and add:

| Name                          | Value               | Description                     |
| ----------------------------- | ------------------- | ------------------------------- |
| `RAILWAY_TOKEN`               | Your Railway token  | From Step 6.1                   |
| `RAILWAY_BACKEND_SERVICE_ID`  | Backend service ID  | From Step 6.2                   |
| `RAILWAY_FRONTEND_SERVICE_ID` | Frontend service ID | From Step 6.2                   |
| `VITE_API_URL`                | Your backend URL    | https://backend-xxx.railway.app |

---

## 📁 Step 7: Update GitHub Actions Workflows

### 7.1 Update Backend Workflow

Edit `.github/workflows/backend-deploy.yml`:

```bash
cd d:\KHTN\WebNC\user-registration
git init
git add .
git commit -m "Initial commit: User registration system"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/user-registration.git
git push -u origin main
```

### 1.2 Repository Structure

Ensure your repository has this structure:

```
user-registration/
├── .github/
│   └── workflows/
│       ├── backend-deploy.yml
│       └── frontend-deploy.yml
├── backend/
│   ├── src/
│   ├── package.json
│   └── ...
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
└── README.md
```

---

## 🔧 Step 2: Backend Deployment (Railway + GitHub Actions)

### 2.1 Setup Railway

1. **Create Railway Account**

   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create New Project**

   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `user-registration` repository
   - Railway will detect the NestJS app

3. **Configure Backend Service**

   - **Name**: `user-registration-backend`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`

4. **Add Environment Variables in Railway**

   - Go to project → Variables
   - Add:
     ```
     NODE_ENV=production
     PORT=5000
     FRONTEND_URL=https://your-app.vercel.app
     ```

5. **Get Railway API Token**

   - Go to Account Settings → Tokens
   - Create new token
   - Copy the token (you'll need it for GitHub Secrets)

6. **Get Project and Service IDs**

   ```bash
   # Install Railway CLI
   npm install -g @railway/cli

   # Login
   railway login

   # Link project
   cd backend
   railway link

   # Get IDs
   railway status
   ```

### 2.2 Create Backend GitHub Action

Create `.github/workflows/backend-deploy.yml`:

```yaml
name: Deploy Backend to Railway

on:
  push:
    branches: [main]
    paths:
      - "backend/**"
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"
          cache-dependency-path: backend/package-lock.json

      - name: Install dependencies
        working-directory: ./backend
        run: npm ci

      - name: Build application
        working-directory: ./backend
        run: npm run build

      - name: Deploy to Railway
        uses: bervProject/railway-deploy@main
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
          service: ${{ secrets.RAILWAY_SERVICE_ID }}
```

---

## 🎨 Step 3: Frontend Deployment (Vercel + GitHub Actions)

### 3.1 Setup Vercel

1. **Create Vercel Account**

   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**

   - Click "Add New..." → "Project"
   - Import your `user-registration` repository
   - Framework Preset: **Vite**
   - Root Directory: `frontend`

3. **Configure Build Settings**

   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Add Environment Variables in Vercel**

   - Go to Project Settings → Environment Variables
   - Add:
     ```
     VITE_API_URL=https://your-backend.railway.app
     ```

5. **Get Vercel Token**

   - Go to Account Settings → Tokens
   - Create new token
   - Copy the token

6. **Get Project Info**

   ```bash
   # Install Vercel CLI
   npm install -g vercel

   # Login
   vercel login

   # Link project
   cd frontend
   vercel link

   # Get org and project IDs from .vercel/project.json
   ```

### 3.2 Create Frontend GitHub Action

Create `.github/workflows/frontend-deploy.yml`:

```yaml
name: Deploy Frontend to Vercel

on:
  push:
    branches: [main]
    paths:
      - "frontend/**"
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"
          cache-dependency-path: frontend/package-lock.json

      - name: Install dependencies
        working-directory: ./frontend
        run: npm ci

      - name: Build application
        working-directory: ./frontend
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: ./frontend
          vercel-args: "--prod"
```

---

## 🔐 Step 4: Configure GitHub Secrets

Go to your GitHub repository → Settings → Secrets and variables → Actions → New repository secret

### Backend Secrets:

- `RAILWAY_TOKEN` - Your Railway API token
- `RAILWAY_SERVICE_ID` - Your Railway service ID

### Frontend Secrets:

- `VERCEL_TOKEN` - Your Vercel token
- `VERCEL_ORG_ID` - Your Vercel organization ID
- `VERCEL_PROJECT_ID` - Your Vercel project ID
- `VITE_API_URL` - Your backend URL (e.g., `https://user-registration-backend.railway.app`)

### How to Add Secrets:

```
1. Go to: https://github.com/YOUR_USERNAME/user-registration/settings/secrets/actions
2. Click "New repository secret"
3. Name: RAILWAY_TOKEN
4. Secret: paste your Railway token
5. Click "Add secret"
6. Repeat for all secrets
```

---

## 📁 Step 5: Create GitHub Actions Workflow Files

### 5.1 Create Backend Workflow

Create file: `.github/workflows/backend-deploy.yml`

```yaml
name: Deploy Backend to Railway

on:
  push:
    branches: [main]
    paths:
      - "backend/**"
  pull_request:
    branches: [main]
    paths:
      - "backend/**"
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Install dependencies
        working-directory: ./backend
        run: npm ci

      - name: Build
        working-directory: ./backend
        run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Install Railway CLI
        run: npm install -g @railway/cli

      - name: Deploy to Railway
        working-directory: ./backend
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
        run: railway up --service ${{ secrets.RAILWAY_SERVICE_ID }}
```

### 5.2 Create Frontend Workflow

Create file: `.github/workflows/frontend-deploy.yml`

```yaml
name: Deploy Frontend to Vercel

on:
  push:
    branches: [main]
    paths:
      - "frontend/**"
  pull_request:
    branches: [main]
    paths:
      - "frontend/**"
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Install dependencies
        working-directory: ./frontend
        run: npm ci

      - name: Build
        working-directory: ./frontend
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
        run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Install Vercel CLI
        run: npm install -g vercel

      - name: Pull Vercel Environment
        working-directory: ./frontend
        run: vercel pull --yes --environment=production --token=${{ secrets.VERCEL_TOKEN }}

      - name: Build Project
        working-directory: ./frontend
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
        run: vercel build --prod --token=${{ secrets.VERCEL_TOKEN }}

      - name: Deploy to Vercel
        working-directory: ./frontend
        run: vercel deploy --prebuilt --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 🚀 Step 6: Deploy Your Application

### 6.1 Commit and Push Workflows

```bash
git add .github/workflows/
git commit -m "Add GitHub Actions CI/CD workflows"
git push origin main
```

### 6.2 Monitor Deployment

1. Go to your GitHub repository
2. Click "Actions" tab
3. Watch the workflows run
4. Check for any errors

### 6.3 Verify Deployment

**Backend:**

- Railway Dashboard: https://railway.app/dashboard
- Check logs and deployment status
- Test API: `https://your-backend.railway.app`

**Frontend:**

- Vercel Dashboard: https://vercel.com/dashboard
- Check deployment status
- Visit: `https://your-app.vercel.app`

---

## � Step 7: Connect Frontend to Backend

### 7.1 Update Backend CORS

In Railway, update the environment variable:

```
FRONTEND_URL=https://your-app.vercel.app
```

### 7.2 Update Frontend API URL

In Vercel, update the environment variable:

```
VITE_API_URL=https://your-backend.railway.app
```

### 7.3 Trigger Redeployment

```bash
# Make a small change to trigger redeployment
git commit --allow-empty -m "Trigger redeployment"
git push origin main
```

---

## ✅ Step 8: Post-Deployment Testing

1. **Test Registration Flow**

   - Visit `https://your-app.vercel.app`
   - Go to Sign Up page
   - Register with: `test@example.com` / `Test@123456`
   - Verify success message

2. **Test Error Handling**

   - Try registering with same email (should fail)
   - Try weak password (should show validation error)
   - Try invalid email format

3. **Test Login Page**

   - Visit login page
   - Test mock authentication

4. **Check Browser Console**

   - No CORS errors
   - No network errors
   - API calls successful

5. **Mobile Testing**
   - Test on mobile device
   - Check responsive design

---

## 🛠️ Troubleshooting

### GitHub Actions Fails

**Issue**: Workflow fails to run

- Check GitHub Secrets are set correctly
- Verify secret names match workflow file
- Check Node.js version compatibility

**Issue**: Build fails

```bash
# Clear cache and rebuild
git commit --allow-empty -m "Clear cache"
git push
```

### Railway Deployment Issues

**Issue**: Backend won't start

- Check Railway logs in dashboard
- Verify environment variables
- Check build command and start command
- Ensure PORT is set correctly

**Issue**: 503 Service Unavailable

- Check Railway service status
- View logs for errors
- Restart service in Railway dashboard

### Vercel Deployment Issues

**Issue**: Build fails

- Check build logs in Vercel dashboard
- Verify `VITE_API_URL` is set
- Check Node.js version
- Clear Vercel cache and redeploy

**Issue**: Environment variables not working

- Redeploy after adding variables
- Variables must start with `VITE_`
- Check variable names (case-sensitive)

### CORS Errors

**Issue**: API calls blocked by CORS

```typescript
// In backend/src/main.ts
app.enableCors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
});
```

- Update `FRONTEND_URL` in Railway
- Ensure it matches your Vercel URL exactly
- Redeploy backend

### API Connection Failed

**Issue**: Frontend can't reach backend

- Check `VITE_API_URL` in Vercel settings
- Ensure backend URL is correct
- Check backend is running in Railway
- Verify no typos in URL

---

## 📊 Monitoring & Logs

### GitHub Actions Logs

```
1. Go to repository → Actions tab
2. Click on workflow run
3. View logs for each step
4. Download logs if needed
```

### Railway Logs

```
1. Go to Railway dashboard
2. Select your backend service
3. Click "Deployments" tab
4. View logs in real-time
```

### Vercel Logs

```
1. Go to Vercel dashboard
2. Select your project
3. Click "Deployments"
4. View function logs and build logs
```

---

## 🔄 Continuous Deployment Workflow

### Automatic Deployment

```
1. Make changes to code locally
2. Commit changes: git commit -m "Update feature"
3. Push to GitHub: git push origin main
4. GitHub Actions automatically:
   - Runs tests
   - Builds application
   - Deploys to Railway/Vercel
5. Check Actions tab for status
6. Verify deployment in dashboards
```

### Manual Deployment Trigger

```yaml
# In workflow file, this enables manual trigger:
on:
  workflow_dispatch:
# To trigger manually:
# Go to Actions tab → Select workflow → Run workflow
```

---

## 🔐 Security Best Practices

- [ ] Never commit secrets to repository
- [ ] Use GitHub Secrets for all sensitive data
- [ ] Set proper CORS origins (no wildcards in production)
- [ ] Use HTTPS for all URLs
- [ ] Enable Railway/Vercel security features
- [ ] Implement rate limiting in backend
- [ ] Add helmet middleware for security headers
- [ ] Regular dependency updates
- [ ] Monitor for security vulnerabilities

---

## 💰 Cost Estimates

### GitHub Actions

- **Free tier**: 2,000 minutes/month
- **Cost**: $0 for most projects

### Railway

- **Free tier**: $5 credit/month
- **Usage-based pricing** after free tier
- **Estimate**: $0-5/month for this project

### Vercel

- **Free tier**: Unlimited for personal projects
- **Bandwidth**: 100 GB/month
- **Cost**: $0 for this project

**Total Monthly Cost: $0-5**

---

## 📝 Example Deployed URLs

After successful deployment:

- **Frontend**: `https://user-registration-123.vercel.app`
- **Backend**: `https://user-registration-backend-production.railway.app`
- **GitHub Actions**: `https://github.com/YOUR_USERNAME/user-registration/actions`

---

## 🎓 Submission Checklist

- [ ] GitHub repository created and public
- [ ] Both workflows in `.github/workflows/` folder
- [ ] All GitHub Secrets configured
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Both applications publicly accessible
- [ ] Registration works end-to-end
- [ ] Login page functional (mock)
- [ ] No CORS errors
- [ ] README updated with live URLs
- [ ] GitHub Actions badge in README (optional)

### Adding GitHub Actions Badge to README

Add this to your `README.md`:

```markdown
![Backend Deploy](https://github.com/YOUR_USERNAME/user-registration/workflows/Deploy%20Backend%20to%20Railway/badge.svg)
![Frontend Deploy](https://github.com/YOUR_USERNAME/user-registration/workflows/Deploy%20Frontend%20to%20Vercel/badge.svg)
```

---

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Railway Documentation](https://docs.railway.app/)
- [Vercel Documentation](https://vercel.com/docs)
- [NestJS Deployment](https://docs.nestjs.com/deployment)
- [Vite Production Build](https://vitejs.dev/guide/build.html)
- [GitHub Actions CI/CD Tutorial](https://docs.github.com/en/actions/deployment)

---

## 🚀 Next Steps After Deployment

1. **Custom Domain** (Optional)

   - Add custom domain in Vercel
   - Update CORS in Railway

2. **Database Integration**

   - Add PostgreSQL/MongoDB in Railway
   - Update backend to use database

3. **Monitoring**

   - Setup uptime monitoring (UptimeRobot)
   - Add error tracking (Sentry)

4. **Enhancements**
   - Add automated tests in workflows
   - Implement staging environment
   - Add deployment notifications (Slack/Discord)

---

**Your application is now deployed with automated CI/CD!** 🎉

Every push to `main` branch will automatically:

- ✅ Run tests
- ✅ Build the application
- ✅ Deploy to production

**Happy deploying!** 🚀

1. **Install Railway CLI:**

   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway:**

   ```bash
   railway login
   ```

3. **Initialize project:**

   ```bash
   cd backend
   railway init
   ```

4. **Set environment variables:**

   ```bash
   railway variables set PORT=5000
   railway variables set NODE_ENV=production
   railway variables set FRONTEND_URL=https://your-frontend-url.vercel.app
   ```

5. **Deploy:**

   ```bash
   railway up
   ```

6. **Get your backend URL:**
   ```bash
   railway status
   ```

### Option 2: Render

1. Create new account at [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `user-registration-backend`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
5. Add environment variables:
   - `PORT`: `5000`
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: `https://your-frontend-url.vercel.app`
6. Click "Create Web Service"
7. Copy the deployed URL (e.g., `https://user-registration-backend.onrender.com`)

### Option 3: Heroku

1. **Install Heroku CLI:**

   ```bash
   npm install -g heroku
   ```

2. **Login:**

   ```bash
   heroku login
   ```

3. **Create app:**

   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Set environment variables:**

   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set FRONTEND_URL=https://your-frontend-url.vercel.app
   ```

5. **Create Procfile** (if not exists):

   ```
   web: npm run start:prod
   ```

6. **Deploy:**

   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

7. **Open app:**
   ```bash
   heroku open
   ```

### Option 4: DigitalOcean App Platform

1. Login to [DigitalOcean](https://www.digitalocean.com)
2. Go to "Apps" → "Create App"
3. Connect your GitHub repository
4. Configure:
   - **Source Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Run Command**: `npm run start:prod`
5. Set environment variables in the app settings
6. Deploy and get your app URL

## 🎨 Frontend Deployment (React)

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**

   ```bash
   npm install -g vercel
   ```

2. **Build the app:**

   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy:**

   ```bash
   vercel
   ```

4. **Follow prompts:**

   - Set up and deploy? Yes
   - Which scope? Your username
   - Link to existing project? No
   - Project name? user-registration-frontend
   - In which directory is your code located? ./

5. **Set environment variables in Vercel dashboard:**
   - Go to project settings → Environment Variables
   - Add `VITE_API_URL` with your backend URL
   - Redeploy: `vercel --prod`

### Option 2: Netlify

1. **Build the app:**

   ```bash
   cd frontend
   npm run build
   ```

2. **Install Netlify CLI:**

   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy:**

   ```bash
   netlify deploy
   ```

4. **Follow prompts:**

   - Create & configure a new site
   - Publish directory: `dist`

5. **Set environment variables:**

   - Go to Site settings → Environment variables
   - Add `VITE_API_URL`

6. **Deploy to production:**
   ```bash
   netlify deploy --prod
   ```

### Option 3: GitHub Pages

1. **Install gh-pages:**

   ```bash
   npm install -D gh-pages
   ```

2. **Update `vite.config.js`:**

   ```javascript
   export default {
     base: '/user-registration/',  // Your repo name
     ...
   }
   ```

3. **Add to `package.json`:**

   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy:**

   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repo Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` → `/ (root)`

### Option 4: AWS S3 + CloudFront

1. **Build the app:**

   ```bash
   npm run build
   ```

2. **Create S3 bucket:**

   - Name: `user-registration-frontend`
   - Enable static website hosting
   - Make bucket public

3. **Upload files:**

   - Upload all files from `dist/` folder

4. **Set bucket policy:**

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::user-registration-frontend/*"
       }
     ]
   }
   ```

5. **Create CloudFront distribution:**
   - Origin: Your S3 bucket
   - Default root object: `index.html`
   - Error pages: 404 → /index.html (for SPA routing)

## 🔗 Connecting Frontend to Backend

After deploying both:

1. **Get backend URL** (e.g., `https://your-app.railway.app`)

2. **Update frontend environment variable:**

   - Set `VITE_API_URL` to your backend URL

3. **Update backend CORS:**

   - Set `FRONTEND_URL` environment variable to your frontend URL

4. **Redeploy both applications**

## ✅ Post-Deployment Testing

1. Visit your frontend URL
2. Navigate to Sign Up page
3. Register a new user with valid credentials
4. Verify success message
5. Try registering again with same email (should fail)
6. Test Login page
7. Check browser console for errors
8. Test on mobile devices

## 🛠️ Troubleshooting

### CORS Errors

- Ensure `FRONTEND_URL` is set correctly in backend
- Check that CORS is enabled in `main.ts`
- Verify both URLs use HTTPS in production

### API Connection Failed

- Check `VITE_API_URL` is correct
- Ensure backend is running and accessible
- Check backend logs for errors
- Verify network/firewall settings

### Build Errors

- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist`
- Check Node.js version compatibility

### Environment Variables Not Working

- Rebuild frontend after changing environment variables
- In Vite, variables must start with `VITE_`
- Check deployment platform's environment variable settings

## 📊 Monitoring & Logs

### Backend Logs

**Railway:**

```bash
railway logs
```

**Heroku:**

```bash
heroku logs --tail
```

**Render:**

- View logs in dashboard → Logs tab

### Frontend Logs

**Vercel:**

- View in dashboard → Deployments → View Logs

**Netlify:**

- View in dashboard → Deploys → View Logs

## 🔒 Security Best Practices

- [ ] Use HTTPS for both frontend and backend
- [ ] Set proper CORS origins (don't use `*` in production)
- [ ] Validate all environment variables
- [ ] Implement rate limiting
- [ ] Add helmet middleware for security headers
- [ ] Use secrets management for sensitive data
- [ ] Enable logging and monitoring
- [ ] Implement proper error handling (don't expose stack traces)

## 💰 Cost Estimates

### Free Tier Options:

- **Railway**: 500 hours/month free
- **Render**: Free tier available (spins down after inactivity)
- **Vercel**: Free for personal projects
- **Netlify**: Free for personal projects
- **Heroku**: Free tier discontinued (paid only)

### Recommended for Students:

- **Backend**: Railway or Render (Free)
- **Frontend**: Vercel or Netlify (Free)
- **Total Cost**: $0/month

## 📝 Example Deployed URLs

After deployment, you'll have:

- **Backend**: `https://user-registration-backend.railway.app`
- **Frontend**: `https://user-registration.vercel.app`

## 🎓 Submission Checklist

- [ ] Both backend and frontend deployed
- [ ] Applications are publicly accessible
- [ ] Registration works end-to-end
- [ ] Login page is functional (mock)
- [ ] README updated with live URLs
- [ ] Source code available on GitHub
- [ ] Environment variables documented

## 📚 Additional Resources

- [NestJS Deployment](https://docs.nestjs.com/deployment)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [React Router on Static Hosts](https://reactrouter.com/en/main/start/deploying)
- [Railway Documentation](https://docs.railway.app/)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)

---

**Good luck with your deployment!** 🚀
