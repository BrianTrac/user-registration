# User Registration Backend API (NestJS)

A modern NestJS backend API for user registration with TypeScript, DTOs, and comprehensive validation.

## Features

- ✅ POST `/user/register` endpoint for user registration
- ✅ Class-validator for DTO validation
- ✅ Email and password validation with custom rules
- ✅ Error handling for duplicate users
- ✅ CORS enabled for frontend integration
- ✅ In-memory user storage (for demonstration)
- ✅ TypeScript support
- ✅ Built-in NestJS exception handling

## API Endpoints

### Register User

**POST** `/user/register`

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

**Error Response (400 - Validation Error):**

```json
{
  "statusCode": 400,
  "message": ["Please provide a valid email address"],
  "error": "Bad Request"
}
```

**Error Response (409 - Conflict):**

```json
{
  "statusCode": 409,
  "message": "User with this email already exists",
  "error": "Conflict"
}
```

## Installation

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (already included):

```
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Running the Server

### Development mode (with auto-reload):

```bash
npm run start:dev
```

### Production mode:

```bash
npm run build
npm run start:prod
```

The server will run on `http://localhost:5000`

## Password Requirements

- Minimum 8 characters
- Maximum 100 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@$!%\*?&)

## Tech Stack

- NestJS (v10.x)
- TypeScript
- Class-validator & Class-transformer
- Express (via @nestjs/platform-express)
- @nestjs/config for environment variables

## Project Structure

```
backend/
├── src/
│   ├── main.ts              # Application entry point
│   ├── app.module.ts        # Root module
│   └── user/
│       ├── user.module.ts       # User feature module
│       ├── user.controller.ts   # User controller (routes)
│       ├── user.service.ts      # User service (business logic)
│       └── dto/
│           └── register-user.dto.ts  # Data Transfer Object
├── nest-cli.json            # NestJS CLI configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## Notes

⚠️ **Important**: This is a demonstration project. In production:

- Use a proper database (MongoDB with Mongoose, PostgreSQL with TypeORM, etc.)
- Hash passwords with bcrypt
- Implement JWT authentication with @nestjs/jwt
- Add rate limiting with @nestjs/throttler
- Use environment-specific configurations
- Implement proper logging
- Add API documentation with @nestjs/swagger
