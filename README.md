# Authencrypt - Simple Developer Authentication System

A minimal authentication system for developers to integrate into their applications.

## Features

- 🔐 Register your app and get credentials (client_id, client_secret)
- 👥 User signup and login through your app
- 🔑 JWT token-based authentication
- 🛡️ Secure password hashing with bcrypt
- 📊 User data stored securely

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   
   Update your `.env` file with database credentials and JWT secret

3. **Create database**
   ```sql
   CREATE DATABASE authencrypt_db;
   ```

4. **Start server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Register Your App
```http
POST /api/apps/register
Content-Type: application/json

{
  "name": "My Application"
}
```

**Response:**
```json
{
  "message": "App registered successfully",
  "client_id": "your-client-id",
  "client_secret": "your-client-secret"
}
```

⚠️ **Save these credentials - you'll need them for user authentication!**

---

### User Signup
```http
POST /api/users/signup
Content-Type: application/json

{
  "client_id": "your-client-id",
  "client_secret": "your-client-secret",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user_id": "user-uuid",
  "email": "john@example.com"
}
```

---

### User Login
```http
POST /api/users/login
Content-Type: application/json

{
  "client_id": "your-client-id",
  "client_secret": "your-client-secret",
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Integration Example

```javascript
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';
const CLIENT_ID = 'your-client-id';
const CLIENT_SECRET = 'your-client-secret';

// Signup user
async function signup(username, email, password) {
  const response = await axios.post(`${API_URL}/users/signup`, {
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    username,
    email,
    password
  });
  return response.data;
}

// Login user
async function login(email, password) {
  const response = await axios.post(`${API_URL}/users/login`, {
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    email,
    password
  });
  return response.data.token;
}
```

## Tech Stack

- Node.js & Express.js
- PostgreSQL
- Sequelize ORM
- JWT
- Bcrypt

## License

ISC
