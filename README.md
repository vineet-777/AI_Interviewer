# AI Mock Interview

A modern AI-powered mock interview application built with React, TypeScript, and Vite. Practice technical interviews with AI-generated questions and receive instant feedback.

## Features

- 🤖 **AI-Powered Questions** - Generate interview questions based on job role and tech stack
- 🎤 **Voice & Text Input** - Answer questions by speaking or typing
- 📊 **Instant Feedback** - Get AI ratings and improvement suggestions
- 🌙 **Modern Dark Theme** - Beautiful UI with emerald accents
- 💾 **Track Progress** - Save and review your interview sessions

## Tech Stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui

**Backend:** Node.js, Express, SQLite (sql.js)

**AI:** Groq (Llama 3.3 70B) - Free tier!

## Quick Start

### 1. Get a Free Groq API Key
Visit [console.groq.com/keys](https://console.groq.com/keys) and create a free API key.

### 2. Setup Backend
```bash
cd server
npm install
```

Create `server/.env`:
```
GROQ_API_KEY=your-groq-api-key-here
PORT=5000
```

Start the server:
```bash
node index.js
```

### 3. Setup Frontend
```bash
# In the root folder
npm install
npm run dev
```

### 4. Open the App
Visit [http://localhost:5173](http://localhost:5173)

## Project Structure

```
├── src/                  # Frontend React app
│   ├── components/       # UI components
│   ├── routes/           # Page components
│   ├── context/          # Auth context
│   ├── lib/              # API utilities
│   └── layouts/          # Layout components
├── server/               # Backend Express server
│   ├── routes/           # API routes
│   ├── services/         # AI service (Groq)
│   └── db.js             # SQLite database
└── public/               # Static assets
```

## Environment Variables

### Backend (`server/.env`)
```
GROQ_API_KEY=your-groq-api-key   # Required - Get free at console.groq.com
PORT=5000                         # Optional - Default 5000
```

### Frontend (`.env`)
```
VITE_API_URL=http://localhost:5000/api   # Optional - Default localhost:5000
```

## License

MIT

## Author

Created by **Vineet Gawali**
