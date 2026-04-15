# Webflow Website Finder

An AI-powered tool that helps you discover websites built with Webflow based on custom criteria. Describe what you're looking for and get curated examples with explanations for why each site matches your needs.

Built for **Webflow Builder Day 2026**.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Backend**: Express.js (Node.js), deployed on Render
- **AI**: OpenAI GPT-4
- **Auth**: Firebase (Google SSO restricted to @webflow.com emails)

## Getting Started

### Prerequisites

- Node.js installed
- OpenAI API key
- Firebase project credentials

### Frontend

```bash
cd WebApp
npm install
npm run dev
```

Runs at `http://localhost:5173`.

### Backend

```bash
cd backend
npm install
npm start
```

Runs on port `8020` by default.

### Environment Variables

**WebApp/.env**:
```
OPENAI_API_KEY=your-key
VITE_FIREBASE_API_KEY=your-firebase-key
```

**backend/.env**:
```
OPENAI_API_KEY=your-key
PORT=8020
```

## Project Structure

```
WebflowWebsiteFinder/
├── WebApp/                  # React frontend
│   ├── src/
│   │   ├── main.jsx         # Entry point & routing
│   │   ├── components.jsx   # Header, Login, ProtectedRoute
│   │   ├── pages.jsx        # Guide & Chat pages
│   │   ├── Firebase/        # Firebase config
│   │   └── contexts/        # Auth state management
│   └── ...
├── backend/                 # Express.js API server
│   └── server.js            # Chat endpoint (GPT-4)
└── README.md
```

## Features

- **Natural language search** — Describe the type of Webflow site you're looking for in plain English
- **AI-powered recommendations** — GPT-4 returns curated website examples with URLs and reasoning
- **Chat interface** — Conversational UI with markdown-formatted responses
- **Google SSO** — Authentication restricted to Webflow employees
- **Guide page** — Step-by-step instructions and example queries to get started
