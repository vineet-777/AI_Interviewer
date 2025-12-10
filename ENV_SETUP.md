# Environment Variables Setup

## Backend (server/.env)

```env
# Groq API Key (required) - Get free at https://console.groq.com/keys
GROQ_API_KEY=gsk_your_api_key_here

# Server Port (optional, defaults to 5000)
PORT=5000
```

## Frontend (.env) - Optional

```env
# API URL (optional, defaults to http://localhost:5000/api)
VITE_API_URL=http://localhost:5000/api
```

## Getting Your Free Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up (no credit card required)
3. Navigate to API Keys
4. Create a new key
5. Copy and paste into `server/.env`
