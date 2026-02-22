# AREntity AI

Production-ready AI Code Assistant powered by FREE LLM providers.

## Overview

AREntity AI is an Amazon Q-style code assistant that:
- 🤖 Understands your entire codebase
- 💬 Provides contextual answers
- 🔌 Works with FREE LLMs (OpenRouter, Ollama)
- 🚀 Plug-and-play for any organization
- 🎨 Beautiful dark-themed UI

## Quick Start

```bash
# Clone
git clone <repo-url>
cd AREntity

# Setup
./setup.sh

# Configure
cp .env.example .env
# Edit .env with your LLM provider

# Run
cd backend && npm run dev &
cd frontend && npm run dev
```

Open http://localhost:3000

## Features

### Core Capabilities
- ✅ Chat interface like Amazon Q
- ✅ Project context awareness
- ✅ RAG-based code retrieval
- ✅ Multiple LLM providers
- ✅ Dark theme UI
- ✅ Copy responses
- ✅ Auto-scroll
- ✅ Loading animations

### LLM Providers

**OpenRouter (Free)**
- Model: deepseek/deepseek-coder
- Free tier available
- Cloud-based

**Ollama (Local)**
- Model: deepseek-coder, codellama
- 100% free
- Runs locally

### Architecture

```
┌─────────────────────────────────────┐
│         Frontend (Next.js)          │
│  - Chat UI                          │
│  - Tailwind Dark Theme              │
└──────────────┬──────────────────────┘
               │ HTTP
┌──────────────▼──────────────────────┐
│       Backend (Express)             │
│  ┌────────────────────────────┐    │
│  │   LLM Adapter Pattern      │    │
│  │  - OpenRouterProvider      │    │
│  │  - OllamaProvider          │    │
│  └────────────────────────────┘    │
│  ┌────────────────────────────┐    │
│  │   Project Loader           │    │
│  │  - Scan files              │    │
│  │  - Ignore node_modules     │    │
│  └────────────────────────────┘    │
│  ┌────────────────────────────┐    │
│  │   RAG Service              │    │
│  │  - Retrieve relevant code  │    │
│  │  - Inject context          │    │
│  └────────────────────────────┘    │
└──────────────┬──────────────────────┘
               │
        ┌──────▼──────┐
        │  LLM APIs   │
        │ OpenRouter  │
        │   Ollama    │
        └─────────────┘
```

## Configuration

### OpenRouter Setup

1. Sign up: https://openrouter.ai
2. Get API key (free tier)
3. Configure:

```env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-xxxxx
PROJECT_PATH=/path/to/your/project
```

### Ollama Setup

1. Install: https://ollama.ai
2. Pull model:
```bash
ollama pull deepseek-coder
```
3. Configure:

```env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder
PROJECT_PATH=/path/to/your/project
```

## Docker Deployment

### OpenRouter
```bash
docker-compose up -d
```

### Ollama (with local LLM)
```bash
docker-compose --profile ollama up -d
```

## Project Structure

```
AREntity/
├── backend/
│   ├── src/
│   │   ├── adapters/          # LLM providers
│   │   ├── services/          # Business logic
│   │   ├── routes/            # API routes
│   │   └── server.ts          # Express app
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── app/               # Next.js pages
│   │   └── components/        # React components
│   ├── package.json
│   └── tailwind.config.ts
├── .env.example
├── docker-compose.yml
└── README.md
```

## API Endpoints

### POST /api/chat
```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Explain the authentication flow"}'
```

### POST /api/reload-project
```bash
curl -X POST http://localhost:3001/api/reload-project
```

### GET /health
```bash
curl http://localhost:3001/health
```

## Usage Examples

**Ask about code:**
```
"How does authentication work in this project?"
```

**Request features:**
```
"Add a new API endpoint for user registration"
```

**Debug issues:**
```
"Why is the login function failing?"
```

**Code review:**
```
"Review the security of the payment module"
```

## Customization

### Change System Prompt
Edit `backend/src/routes/chat.ts`:
```typescript
const SYSTEM_PROMPT = `Your custom instructions...`;
```

### Adjust Context Size
Edit `backend/src/services/RAGService.ts`:
```typescript
retrieveRelevantChunks(chunks, query, 10) // More context
```

### Add New LLM Provider
1. Create `backend/src/adapters/NewProvider.ts`
2. Implement `LLMProvider` interface
3. Add to `getLLMProvider()` switch

### Customize UI Theme
Edit `frontend/src/app/globals.css` and component styles.

## Tech Stack

- **Backend:** Node.js, Express, TypeScript
- **Frontend:** Next.js 14, React, Tailwind CSS
- **LLM:** OpenRouter / Ollama
- **Deployment:** Docker, Docker Compose

## Documentation

- [Quick Start Guide](QUICKSTART.md)
- [API Documentation](API.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Project Structure](PROJECT_STRUCTURE.md)

## Security

- ✅ **Automatic data sanitization** - API keys, passwords, emails redacted before sending to LLMs
- ✅ **Path traversal protection** - Secure file access
- ✅ **Security logging** - All security events logged
- ✅ **Local mode support** - 100% on-premise with Ollama
- ✅ API keys stored in backend only
- ✅ No sensitive data in frontend
- ✅ CORS configured
- ✅ Request size limits
- ✅ Input validation
- ✅ **Clear chat confirmation** - Secure data deletion

**See [SECURITY.md](SECURITY.md) for complete security documentation**

## Troubleshooting

**Backend won't start:**
```bash
# Check .env exists
cat .env

# Verify API key
echo $OPENROUTER_API_KEY
```

**No project context:**
```bash
# Reload project
curl -X POST http://localhost:3001/api/reload-project
```

**Ollama connection error:**
```bash
# Start Ollama
ollama serve

# Test
curl http://localhost:11434
```

## Contributing

1. Fork the repo
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## License

MIT License - see LICENSE file

## Support

- GitHub Issues: Report bugs
- Discussions: Ask questions
- Email: support@arentity.ai

## Roadmap

- [ ] Streaming responses
- [ ] Multi-file editing
- [ ] Code generation
- [ ] Test generation
- [ ] More LLM providers
- [ ] VSCode extension
- [ ] CLI tool

---

Built with ❤️ for developers by developers
