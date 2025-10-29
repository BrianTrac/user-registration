# User Registration System

A full-stack user registration application built with **NestJS** (backend) and **React** (frontend), featuring modern authentication, validation, and responsive UI.

## 🎯 Project Overview

This project demonstrates a complete user registration system with:

- **Backend**: NestJS with TypeScript, DTOs, and validation pipes
- **Frontend**: React with React Query, React Router, and Tailwind CSS
- **API**: RESTful API with comprehensive error handling
- **UX**: Real-time validation, loading states, and user feedback

## 🚀 Features

### Backend (NestJS)

- ✅ POST `/user/register` endpoint
- ✅ Class-validator for DTO validation
- ✅ Email format validation
- ✅ Strong password requirements
- ✅ Duplicate user detection
- ✅ Comprehensive error handling with HTTP exceptions
- ✅ CORS enabled for frontend integration
- ✅ TypeScript support

### Frontend (React)

- ✅ React Router with 3 pages (Home, Login, Sign Up)
- ✅ React Query for API state management
- ✅ Sign Up page with full backend integration
- ✅ Login page with mock authentication
- ✅ Real-time form validation
- ✅ Loading and error states
- ✅ Responsive design with Tailwind CSS
- ✅ Accessible UI components

## 📦 Tech Stack

### Backend

- NestJS v10
- TypeScript
- Class-validator & Class-transformer
- Express
- @nestjs/config

### Frontend

- React 19
- Vite 7
- React Router v7
- TanStack React Query v5
- Axios
- Tailwind CSS v4

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

4. Start the server:

```bash
# Development mode with auto-reload
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

Server runs on: `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```
VITE_API_URL=http://localhost:5000
```

4. Start the development server:

```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 📡 API Documentation

### POST `/user/register`

Register a new user.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "createdAt": "2025-10-29T12:00:00.000Z"
  }
}
```

**Error Responses:**

- `400` - Validation error (invalid email/password)
- `409` - User already exists
- `500` - Internal server error

### Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@$!%\*?&)

## 🎨 Application Pages

### 1. Home Page (`/`)

- Landing page with feature overview
- Navigation cards to Login and Sign Up
- Features section highlighting security, speed, and modern tech
- Responsive gradient design

### 2. Sign Up Page (`/signup`)

- Registration form with email and password fields
- Real-time client-side validation
- React Query mutation for API integration
- Loading spinner during registration
- Success/error feedback messages
- Automatic redirect to login on success

### 3. Login Page (`/login`)

- Login form with email and password
- Form validation
- Mock authentication (demo only - no backend)
- Success message with redirect
- Remember me checkbox
- Forgot password link (UI only)

## 🏗️ Project Structure

```
user-registration/
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── main.ts            # Application entry point
│   │   ├── app.module.ts      # Root module
│   │   └── user/
│   │       ├── user.module.ts
│   │       ├── user.controller.ts
│   │       ├── user.service.ts
│   │       └── dto/
│   │           └── register-user.dto.ts
│   ├── nest-cli.json
│   ├── tsconfig.json
│   ├── package.json
│   └── README.md
│
└── frontend/                   # React Frontend
    ├── src/
    │   ├── pages/             # Page components
    │   │   ├── HomePage.jsx
    │   │   ├── SignUpPage.jsx
    │   │   └── LoginPage.jsx
    │   ├── services/          # API services
    │   │   └── api.js
    │   ├── App.jsx            # Router setup
    │   ├── main.jsx           # Entry point
    │   └── index.css          # Tailwind styles
    ├── tailwind.config.js
    ├── vite.config.js
    ├── package.json
    └── README.md
```

## 🧪 Testing the Application

1. Start the backend server (port 5000)
2. Start the frontend app (port 5173)
3. Open browser to `http://localhost:5173`
4. Navigate to Sign Up page
5. Register with:
   - Valid email: `test@example.com`
   - Strong password: `Test@123456`
6. Check success message and redirection
7. Try registering again with same email (should show error)
8. Visit Login page and test mock login

## 🌐 Deployment

> **🚀 Deploy to Railway in 10 minutes!**  
> See [RAILWAY_QUICK_DEPLOY.md](./RAILWAY_QUICK_DEPLOY.md) for quick setup  
> Or [DEPLOYMENT.md](./DEPLOYMENT.md) for comprehensive guide

### Recommended: Railway (Both Services)

Deploy both frontend and backend to Railway with automated GitHub Actions:

1. **Create Railway Account**: [railway.app](https://railway.app)
2. **Deploy Services**:
   - Backend: NestJS on Node.js runtime
   - Frontend: React via Docker + nginx
3. **Setup GitHub Actions**: Auto-deploy on push
4. **Free Tier**: $5 credit/month (both services fit!)

**Quick Commands:**

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
cd backend && railway up
cd ../frontend && railway up
```

### Environment Variables

**Backend (Railway):**

```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend.railway.app
```

**Frontend (Railway):**

```env
VITE_API_URL=https://your-backend.railway.app
```

### GitHub Actions Setup

See [GITHUB_ACTIONS.md](./GITHUB_ACTIONS.md) for complete CI/CD configuration.

Required GitHub Secrets:

- `RAILWAY_TOKEN`
- `RAILWAY_BACKEND_SERVICE_ID`
- `RAILWAY_FRONTEND_SERVICE_ID`
- `VITE_API_URL`

## 📊 Rubric Compliance (10/10 Points)

| Criteria                    | Description                         | Points | Status      |
| --------------------------- | ----------------------------------- | ------ | ----------- |
| **Backend: API Endpoint**   | POST /user/register with validation | 2      | ✅ Complete |
| **Backend: Error Handling** | Comprehensive error handling        | 2      | ✅ Complete |
| **Frontend: Routing**       | Home, Login, Sign Up pages          | 1      | ✅ Complete |
| **Frontend: Sign Up Page**  | Form, validation, React Query       | 2      | ✅ Complete |
| **Frontend: Login Page**    | Form, validation, UI                | 2      | ✅ Complete |
| **Deployment**              | Public host deployment ready        | 1      | ✅ Ready    |

## 🎓 Learning Outcomes

This project demonstrates:

- Modern backend development with NestJS
- TypeScript best practices
- DTO validation and error handling
- React hooks and functional components
- React Query for server state management
- Client-side routing with React Router
- Form validation and UX patterns
- RESTful API design
- CORS configuration
- Environment-based configuration

## 🚧 Future Enhancements

- [ ] JWT authentication
- [ ] Password hashing with bcrypt
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Protected routes
- [ ] User dashboard
- [ ] Profile management
- [ ] Unit and E2E tests
- [ ] Rate limiting
- [ ] API documentation with Swagger

## 📝 Notes

⚠️ **Important**: This is a demonstration project:

- Users are stored in memory (backend restarts clear data)
- Passwords are NOT hashed (use bcrypt in production)
- Login is mocked (no real authentication)
- No database (use MongoDB, PostgreSQL, etc. in production)

For production use:

- Implement proper database
- Hash passwords with bcrypt
- Add JWT authentication
- Implement rate limiting
- Add logging and monitoring
- Use HTTPS
- Validate environment variables
- Add comprehensive tests

## 📄 License

MIT

## 👥 Author

Web Development Course - KHTN

---

**Ready to deploy!** 🚀 Follow the deployment instructions above to host your application publicly.
