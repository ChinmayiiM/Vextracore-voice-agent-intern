# Vextracore Voice AI Agent

A browser-based Voice AI Agent: Speech-to-Text → LLM reasoning → Text-to-Speech,
with a FastAPI backend, MongoDB persistence, tool/function calling, and auth.

## Project Structure

```
vextracore-voice-agent/
├── backend/          # FastAPI app, MongoDB, LLM/agent logic, tools
├── frontend/         # React + Vite + Tailwind UI (mic input, voice output)
├── .env.example       # Template for required environment variables
└── README.md
```

## Day 1 Status

- [x] Repo initialized
- [x] Backend scaffold (FastAPI, `/health` endpoint)
- [x] Frontend scaffold (React + Vite)
- [x] `.env.example` documented
- [ ] STT integration (Day 3)
- [ ] TTS integration (Day 4)
- [ ] LLM integration (Day 5)

## Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # on Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Visit `http://localhost:8000/health` — you should see `{"status": "ok"}`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit the URL shown in the terminal (usually `http://localhost:5173`).

## Environment Variables

Copy `.env.example` to `.env` and fill in real values. Never commit `.env`.

```bash
cp .env.example .env
```

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + Tailwind CSS |
| Backend | Python + FastAPI |
| Database | MongoDB |
| AI/LLM | TBD (Day 5) |
| STT | TBD (Day 3) |
| TTS | TBD (Day 4) |
