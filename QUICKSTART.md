# Quick Start Guide

## Option 1: Automated Setup

```bash
./setup.sh
```

Then edit `.env` and run:
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

## Option 2: Docker

```bash
cp .env.example .env
# Edit .env with your settings

# With OpenRouter
docker-compose up -d

# With Ollama (local)
docker-compose --profile ollama up -d
```

## Option 3: Manual Setup

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Configuration

### OpenRouter (Free)
```env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-xxxxx
PROJECT_PATH=/path/to/your/project
```

### Ollama (Local)
```bash
# Install Ollama first
ollama pull deepseek-coder
```

```env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder
PROJECT_PATH=/path/to/your/project
```

## Access

Frontend: http://localhost:3000
Backend: http://localhost:3001

## Test

1. Open http://localhost:3000
2. Ask: "What files are in this project?"
3. Ask: "Explain the main functionality"
4. Ask: "How can I add a new feature?"

## Troubleshooting

**Port already in use:**
```bash
# Change ports in package.json scripts
# Backend: PORT=3002 npm run dev
# Frontend: next dev -p 3001
```

**Ollama not found:**
```bash
# Start Ollama
ollama serve

# Verify
curl http://localhost:11434
```

**No project context:**
```bash
# Reload project
curl -X POST http://localhost:3001/api/reload-project
```
