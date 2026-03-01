# 🚀 AREntity AI - Deployment Guide

## Quick Deploy Options

### Option 1: Docker (Recommended)

```bash
# Build and run
docker-compose up -d

# Access
Frontend: http://localhost:3000
Backend: http://localhost:3001
```

### Option 2: Manual Deploy

```bash
# Backend
cd backend
npm install
npm run build
npm start

# Frontend
cd frontend
npm install
npm run build
npm start
```

### Option 3: Cloud Deploy

#### Vercel (Frontend)
```bash
cd frontend
vercel deploy --prod
```

#### Railway/Render (Backend)
```bash
# Push to GitHub first
# Then connect repo to Railway/Render
```

## Environment Variables

Create `.env` in root:

```env
# LLM Provider (choose one)
LLM_PROVIDER=groq
GROQ_API_KEY=your_groq_key

# OR
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder

# OR
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=your_openrouter_key

# Project Path
PROJECT_PATH=/path/to/your/project

# Port
PORT=3001
```

## Production Checklist

- [ ] Set environment variables
- [ ] Configure LLM provider
- [ ] Set PROJECT_PATH
- [ ] Enable HTTPS
- [ ] Set up authentication
- [ ] Configure CORS
- [ ] Enable security logging
- [ ] Set up monitoring

## Access

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Health: http://localhost:3001/health

## Done! 🎉
