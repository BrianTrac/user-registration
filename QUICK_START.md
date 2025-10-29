# Quick Start Guide

Get the application running locally in 3 minutes!

## Prerequisites

- Node.js v18+ installed
- npm installed
- Terminal/Command Prompt

## 🚀 Quick Setup (3 Steps)

### Step 1: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Start Backend

Open a new terminal:

```bash
cd backend
npm run start:dev
```

✅ Backend running at: `http://localhost:5000`

### Step 3: Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

✅ Frontend running at: `http://localhost:5173`

## 🎉 You're Ready!

Open your browser to: **http://localhost:5173**

## 🧪 Test the Application

1. **Visit Home Page** - See the landing page with navigation options
2. **Go to Sign Up** - Click "Sign Up" button
3. **Register a User**:
   - Email: `test@example.com`
   - Password: `Test@123456`
4. **See Success** - You should see a success message
5. **Try Login** - Click on Login and test the mock login

## 📝 Test Credentials

### For Sign Up (Real Backend Integration):

- **Email**: Any valid email format
- **Password**: Must meet requirements:
  - Min 8 characters
  - 1 uppercase letter
  - 1 lowercase letter
  - 1 number
  - 1 special character (@$!%\*?&)

### For Login (Mock - No Backend):

- **Email**: Any valid email
- **Password**: Any 8+ character password

## ⚠️ Common Issues

### Backend Won't Start

- Make sure port 5000 is not in use
- Run: `npm install` in backend directory
- Check if `.env` file exists in backend

### Frontend Won't Start

- Make sure port 5173 is not in use
- Run: `npm install` in frontend directory
- Clear browser cache

### CORS Error

- Make sure backend is running first
- Check `.env` file in frontend has: `VITE_API_URL=http://localhost:5000`

### Registration Not Working

- Check backend terminal for errors
- Verify backend is running on port 5000
- Check browser console for errors

## 🔍 Verify Everything is Working

### Backend Health Check

Open browser to: `http://localhost:5000`

You should see the NestJS default page or be able to access the API.

### Frontend Routes

- Home: `http://localhost:5173/`
- Sign Up: `http://localhost:5173/signup`
- Login: `http://localhost:5173/login`

### Test API Directly (Optional)

Using curl or Postman:

```bash
curl -X POST http://localhost:5000/user/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@123456"}'
```

Expected response:

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "email": "test@example.com",
    "createdAt": "2025-10-29T..."
  }
}
```

## 🎯 Next Steps

- Read the main [README.md](./README.md) for detailed documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions
- Explore the code structure
- Try modifying the UI components
- Add more features!

## 💡 Tips

- Backend auto-reloads on file changes (`npm run start:dev`)
- Frontend hot-reloads automatically (Vite HMR)
- Check browser DevTools console for debugging
- Use React DevTools extension for component inspection
- Use React Query DevTools (already integrated)

## 📱 Test on Mobile

To test on your phone (same network):

1. Find your computer's IP address:

   ```bash
   # Windows
   ipconfig

   # Mac/Linux
   ifconfig
   ```

2. Update frontend to listen on all interfaces:

   ```bash
   npm run dev -- --host
   ```

3. Visit on phone: `http://YOUR_IP:5173`

## 🛑 Stopping the Servers

Press `Ctrl + C` in each terminal to stop the servers.

---

**Happy coding!** 🎉 If you encounter any issues, check the troubleshooting section above or refer to the main README.
