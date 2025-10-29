# User Registration System - Frontend

A modern React frontend application for user registration built with Vite, React Query, React Router, and Tailwind CSS.

## 🚀 Features

- **React Router** for client-side routing (Home, Login, Sign Up)
- **React Query** for efficient API state management
- **Tailwind CSS** for modern, responsive styling
- **Form Validation** with real-time feedback
- **Loading States** with visual indicators
- **Error Handling** with user-friendly messages
- **Responsive Design** works on all devices
- **Accessible UI** following best practices

## 📦 Tech Stack

- **React 19** - UI Library
- **Vite 7** - Build Tool
- **React Router v7** - Routing
- **TanStack React Query v5** - Server State Management
- **Axios** - HTTP Client
- **Tailwind CSS v4** - Styling

## 🛠️ Installation

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```
VITE_API_URL=http://localhost:5000
```

## 🏃‍♂️ Running the Application

### Development Mode

```bash
npm run dev
```

The app will run on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📄 Pages

### Home Page (`/`)

- Landing page with overview
- Navigation to Login and Sign Up
- Features showcase
- Modern gradient design

### Sign Up Page (`/signup`)

- Registration form with email and password
- Real-time validation
- React Query mutation for API integration
- Success/Error feedback
- Loading state indicators

### Login Page (`/login`)

- Login form with validation
- Mock authentication (demo only)
- Success feedback with redirection
- Remember me option
- Forgot password link (UI only)

## 🔒 Validation Rules

### Email

- Required field
- Must be valid email format

### Password

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@$!%\*?&)

## 🎨 UI Components & Styling

Custom Tailwind classes defined in `src/index.css`:

- `.btn-primary` - Primary action buttons
- `.btn-secondary` - Secondary action buttons
- `.input-field` - Form input fields
- `.input-error` - Error state for inputs
- `.label` - Form labels
- `.error-message` - Error messages
- `.card` - Card containers

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images, icons
│   ├── pages/           # Page components
│   │   ├── HomePage.jsx
│   │   ├── SignUpPage.jsx
│   │   └── LoginPage.jsx
│   ├── services/        # API services
│   │   └── api.js
│   ├── App.jsx          # Main app component
│   ├── App.css          # App styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles with Tailwind
├── .env                 # Environment variables
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── vite.config.js       # Vite configuration
└── package.json
```

## 🔌 API Integration

The app connects to the NestJS backend using React Query:

```javascript
// Registration mutation
const registerMutation = useMutation({
  mutationFn: authService.register,
  onSuccess: (data) => {
    // Handle success
  },
  onError: (error) => {
    // Handle errors
  },
});
```

API base URL is configurable via environment variables.

## 🎯 React Query Benefits

- **Automatic Caching** - Reduces unnecessary API calls
- **Loading States** - Built-in loading indicators
- **Error Handling** - Simplified error management
- **Retry Logic** - Automatic retry on failure
- **Optimistic Updates** - Better UX

## 🌐 Deployment

### Build the app:

```bash
npm run build
```

The `dist/` folder will contain the production build.

### Deployment Options:

1. **Vercel** - `vercel`
2. **Netlify** - Drag and drop `dist` folder
3. **GitHub Pages** - Deploy `dist` folder
4. **AWS S3 + CloudFront** - Upload to S3

### Environment Variables for Production

Set `VITE_API_URL` to your production backend URL.

## 📝 Notes

- **Login is Mock**: The login page doesn't connect to a real backend (as per requirements)
- **Registration is Real**: Sign up page integrates with the NestJS backend
- **Responsive**: Fully responsive design for all devices
- **Accessible**: Follows WCAG guidelines

## 📄 License

MIT
