# NoteAI — AI-Powered Notes Generator

> Transform any topic or raw text into beautifully structured study notes using the Google Gemini AI API.

![Tech Stack](https://img.shields.io/badge/Stack-React%20%2B%20Node.js%20%2B%20Gemini-1D9E75?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## Features

- **5 Note Formats** — Structured, Quick Summary, Bullet Points, Cornell Style, Mind Map
- **3 Depth Levels** — Basic, Intermediate, Advanced
- **Markdown Rendering** — Clean, readable output with headings, bullets, bold, code
- **Session History** — Browse and reload previously generated notes
- **Copy to Clipboard** — One-click copying
- **Rate Limiting** — Built-in API abuse prevention
- **Responsive UI** — Works on desktop and mobile

---

## Project Structure

```
noteai/
├── backend/                  # Express.js API
│   ├── controllers/
│   │   ├── notesController.js    # Core AI generation logic
│   │   └── historyController.js  # History endpoints
│   ├── middleware/
│   │   ├── errorHandler.js       # Global error handling
│   │   └── rateLimiter.js        # API rate limiting
│   ├── routes/
│   │   ├── notes.js              # /api/notes routes
│   │   └── history.js            # /api/history routes
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Entry point
│
├── frontend/                 # React App
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── NoteForm.jsx      # Input form (topic, format, depth)
│   │   │   ├── NoteDisplay.jsx   # Rendered markdown notes
│   │   │   └── HistorySidebar.jsx
│   │   ├── hooks/
│   │   │   └── useNotes.js       # Custom React hook (all API calls)
│   │   ├── utils/
│   │   │   └── api.js            # Axios instance + API methods
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json              # Root — concurrent dev scripts
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- A [Google Gemini API key](https://makersuite.google.com/app/apikey)

### 1. Clone & install dependencies

```bash
git clone https://github.com/yourusername/noteai.git
cd noteai
npm install          # installs concurrently at root
npm run install:all  # installs backend + frontend dependencies
```

### 2. Configure environment variables

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env and add your GEMINI_API_KEY

# Frontend
cp frontend/.env.example frontend/.env
# (defaults to http://localhost:5000/api — no changes needed for local dev)
```

### 3. Run in development mode

```bash
npm run dev
# Starts backend on http://localhost:5000
# Starts frontend on http://localhost:3000
```

---

## API Reference

### Notes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/notes/generate` | Generate AI notes |
| `GET`  | `/api/notes` | List all notes (session) |
| `GET`  | `/api/notes/:id` | Get note by ID |
| `DELETE` | `/api/notes/:id` | Delete a note |

**POST `/api/notes/generate` — Request body:**
```json
{
  "topic":  "Photosynthesis",
  "format": "structured",
  "depth":  "intermediate"
}
```

**Response:**
```json
{
  "success": true,
  "note": {
    "id":        "uuid",
    "topic":     "Photosynthesis",
    "format":    "structured",
    "depth":     "intermediate",
    "content":   "# Photosynthesis\n\n...",
    "wordCount": 342,
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### History

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/history?limit=10` | Get recent notes metadata |
| `DELETE` | `/api/history` | Clear all history |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Markdown, Axios, Lucide React |
| Backend  | Node.js, Express 4, Helmet, Morgan |
| AI       | Anthropic Claude API (`@anthropic-ai/sdk`) |
| Dev      | Nodemon, Concurrently |

---

## Deployment

### Backend (Railway / Render / Heroku)
1. Set `ANTHROPIC_API_KEY`, `PORT`, `NODE_ENV=production`, `FRONTEND_URL` as environment variables
2. Set start command to `node server.js`

### Frontend (Vercel / Netlify)
1. Set `REACT_APP_API_URL` to your deployed backend URL
2. Build command: `npm run build`
3. Publish directory: `build/`

---

## Resume Description

> **NoteAI — AI-Powered Notes Generator** · *React, Node.js/Express, Anthropic Claude API*
>
> Built a full-stack web application that transforms any topic into structured study notes using Claude AI.
> Features a REST API with rate limiting, CORS, and error handling; a React frontend with custom hooks,
> markdown rendering, and session history. Supports 5 note formats and 3 depth levels.

---

## License

MIT
