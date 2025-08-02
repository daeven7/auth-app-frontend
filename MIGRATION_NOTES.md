# Migration Notes: Zustand to Redux + API Updates

## Overview
This migration updates the React Vite auth app from Zustand to Redux Toolkit and integrates with new API endpoints.

## Changes Made

### 1. Package Updates
- Updated all packages to latest versions
- Replaced `zustand` with `@reduxjs/toolkit` and `react-redux`
- Updated `@tanstack/react-query` to latest version

### 2. Redux Implementation
- Created Redux store configuration (`src/store/index.ts`)
- Implemented auth slice with async thunks (`src/store/slices/authSlice.ts`)
- Added Redux hooks (`src/store/hooks.ts`)
- Replaced Zustand store with Redux state management

### 3. API Integration Updates
- Updated auth service to match new API structure
- Added refresh token functionality
- Updated endpoints:
  - Sign Up: `/api/auth/register`
  - Sign In: `/api/auth/login`
  - Refresh Token: `/api/auth/refresh`

### 4. Component Updates
- **SignIn**: Updated to use Redux actions and state
- **SignUp**: Updated to use Redux, removed name field (not required by new API)
- **Navbar**: Updated to use Redux state for user info and logout
- **ProtectedRoute**: Updated to use Redux authentication state
- **Dashboard**: Updated to use Redux logout action

### 5. Authentication Flow
- Added automatic token refresh on 401 errors
- Implemented proper token storage (access + refresh tokens)
- Added auth check hook for app initialization
- Removed old AuthProvider context

### 6. Type Updates
- Updated auth types to match new API responses
- Added proper typing for user object, tokens, and API responses

## New API Structure

### Sign Up
```typescript
// Request
{
  "email": "test@example.com",
  "password": "password123"
}

// Response
{
  "message": "User registered successfully",
  "user": {
    "id": "688dd4d4fbe00074a01a7bc9",
    "email": "jon@example.com"
  }
}
```

### Sign In
```typescript
// Request
{
  "email": "test@example.com",
  "password": "password123"
}

// Response
{
  "message": "Login successful",
  "user": {
    "id": "688d1dbe84dadb8d80ea2072",
    "email": "test@example.com"
  },
  "accessToken": "xxx",
  "refreshToken": "xxx"
}
```

### Refresh Token
```typescript
// Request
{
  "refreshToken": "xxx"
}

// Response
{
  "accessToken": "xxx",
  "refreshToken": "xxx"
}
```

## Usage

### Redux Hooks
```typescript
import { useAppDispatch, useAppSelector } from './store/hooks';
import { signIn, signUp, logout, refreshToken } from './store/slices/authSlice';

// In component
const dispatch = useAppDispatch();
const { isAuthenticated, user, loading, error } = useAppSelector(state => state.auth);

// Actions
await dispatch(signIn({ email, password })).unwrap();
await dispatch(signUp({ email, password })).unwrap();
await dispatch(logout()).unwrap();
```

### Authentication Check
The app automatically checks authentication status on load using the `useAuthCheck` hook.

## Environment Variables
Make sure your `.env` file has:
```
VITE_BASE_URL=http://localhost:3000/api
```

## Next Steps
1. Run `npm install` to install updated dependencies
2. Test the authentication flow with your new API
3. Verify token refresh functionality works correctly
4. Test protected routes and logout functionality 