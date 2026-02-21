# Install Ollama Manually

## Download and Install

1. Go to https://ollama.ai/download
2. Download Ollama for macOS
3. Install the .dmg file
4. Open Terminal and run:

```bash
ollama serve
```

5. In another terminal, pull a model:

```bash
ollama pull llama3.2
```

6. Update AREntity .env:

```bash
cd AREntity
nano .env
```

Change to:
```env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
PROJECT_PATH=../
PORT=3001
```

7. Restart backend:

```bash
cd backend
npm run dev
```

8. Open http://localhost:3000 and chat!

## 100% Free, No API Keys Needed!
