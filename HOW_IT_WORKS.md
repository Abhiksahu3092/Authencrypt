# Authencrypt - How It Works

## System Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    DEVELOPER SIDE                            │
└─────────────────────────────────────────────────────────────┘

1. Developer Registers App
   POST /api/apps/register
   { "name": "My App" }
   
   ↓
   
   Receives: client_id & client_secret
   (Store these securely!)


┌─────────────────────────────────────────────────────────────┐
│                      USER SIDE                               │
└─────────────────────────────────────────────────────────────┘

2. User Signs Up (through developer's app)
   POST /api/users/signup
   {
     "client_id": "...",
     "client_secret": "...",
     "username": "johndoe",
     "email": "john@example.com",
     "password": "password123"
   }
   
   ↓
   
   User Created & Stored in Authencrypt DB


3. User Logs In (through developer's app)
   POST /api/users/login
   {
     "client_id": "...",
     "client_secret": "...",
     "email": "john@example.com",
     "password": "password123"
   }
   
   ↓
   
   Receives: JWT Token
   (Use this token to verify user in your app)
```

## Database Structure

```
┌─────────────┐         ┌─────────────┐
│    App      │         │    User     │
├─────────────┤         ├─────────────┤
│ id (PK)     │◄────────│ id (PK)     │
│ name        │    1:N  │ username    │
│ client_id   │         │ email       │
│ client_sec  │         │ password    │
│ created_at  │         │ role        │
│ updated_at  │         │ app_id (FK) │
└─────────────┘         │ created_at  │
                        │ updated_at  │
                        └─────────────┘
```

## What Gets Stored

### When Developer Registers App:
- App name
- Generated client_id (UUID)
- Generated client_secret (random 64-char hex)

### When User Signs Up:
- Username
- Email (unique per app)
- Hashed password (bcrypt)
- Role (default: USER)
- Associated app_id

### When User Logs In:
- Validates credentials
- Returns JWT token containing:
  - user_id
  - email
  - app_id
  - expiry (24 hours)

## Security Features

✅ Passwords are hashed with bcrypt (never stored in plain text)
✅ App credentials required for all user operations
✅ JWT tokens for stateless authentication
✅ Email is unique per app (same email can exist in different apps)
✅ Database uses PostgreSQL with proper foreign keys

## Usage in Your App

```javascript
// Step 1: Get your credentials (do this once)
const credentials = await registerApp("My App");
// Save credentials.client_id and credentials.client_secret

// Step 2: Let users sign up
const userSignup = await signup(
  CLIENT_ID,
  CLIENT_SECRET,
  "johndoe",
  "john@example.com",
  "password123"
);

// Step 3: Let users log in
const userLogin = await login(
  CLIENT_ID,
  CLIENT_SECRET,
  "john@example.com",
  "password123"
);

// Step 4: Use the token in your app
const token = userLogin.token;
// Verify this token in your app to authenticate the user
```

## That's It! 🎉

Simple, secure authentication for your apps without the complexity!
