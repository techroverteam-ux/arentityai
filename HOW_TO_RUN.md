# HOW TO RUN AREntity AI

## Prerequisites

- Node.js v16+ installed
- npm installed
- OpenRouter API key (get free at https://openrouter.ai)

## First Time Setup

### Step 1: Install Dependencies

```bash
cd AREntity
./setup.sh
```

This will:
- Install backend dependencies
- Install frontend dependencies
- Create .env file

### Step 2: Configure Environment

```bash
nano .env
```

Add your OpenRouter API key:
```env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
PROJECT_PATH=./backend
PORT=3001
```

Save and exit (Ctrl+X, Y, Enter)

## Running the Application

### Option 1: Using Start Script (Recommended)

```bash
./start.sh
```

### Option 2: Using npm

```bash
npm start
```

### Option 3: Manual Start

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Accessing the Application

Once started, open your browser:

**Frontend (Chat UI):** http://localhost:3000
**Backend (API):** http://localhost:3001

## Stopping the Application

### Using Stop Script

```bash
./stop.sh
```

### Using npm

```bash
npm stop
```

### Manual Stop

Press `Ctrl+C` in each terminal

## Viewing Logs

```bash
# Backend logs
tail -f backend.log

# Frontend logs
tail -f frontend.log
```

## Testing the Application

### Test Backend Health

```bash
curl http://localhost:3001/health
```

Expected response:
```json
{"status":"ok","provider":"openrouter"}
```

### Test Chat API

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello, what files are in this project?"}'
```

### Test Frontend

Open http://localhost:3000 and type a message in the chat.

## Troubleshooting

### Port Already in Use

```bash
# Kill processes on ports
lsof -ti:3001 | xargs kill -9
lsof -ti:3000 | xargs kill -9

# Then restart
./start.sh
```

### Backend Won't Start

```bash
# Check .env file exists
cat .env

# Check API key is set
grep OPENROUTER_API_KEY .env

# View backend logs
cat backend.log
```

### Frontend Won't Start

```bash
# Reinstall dependencies
cd frontend
rm -rf node_modules
npm install

# View frontend logs
cat frontend.log
```

### No Response from LLM

1. Verify API key is correct in .env
2. Check you have internet connection
3. Test API key:
```bash
curl https://openrouter.ai/api/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## Complete Workflow

```bash
# 1. First time setup
cd AREntity
./setup.sh
cp .env.example .env
nano .env  # Add your API key

# 2. Start application
./start.sh

# 3. Open browser
# Go to http://localhost:3000

# 4. Start chatting
# Type: "What files are in this project?"

# 5. Stop when done
./stop.sh
```

## Quick Commands Reference

| Command | Description |
|---------|-------------|
| `./setup.sh` | Install dependencies |
| `./start.sh` | Start both backend and frontend |
| `./stop.sh` | Stop all services |
| `npm start` | Alternative start command |
| `npm stop` | Alternative stop command |
| `tail -f backend.log` | View backend logs |
| `tail -f frontend.log` | View frontend logs |

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `LLM_PROVIDER` | LLM provider to use | `openrouter` or `ollama` |
| `OPENROUTER_API_KEY` | OpenRouter API key | `sk-or-v1-xxxxx` |
| `PROJECT_PATH` | Path to scan for code | `./backend` |
| `PORT` | Backend port | `3001` |

## Using Ollama (Local LLM)

If you want to use Ollama instead of OpenRouter:

```bash
# Install Ollama
# Visit https://ollama.ai

# Pull model
ollama pull deepseek-coder

# Update .env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder
PROJECT_PATH=./backend

# Start application
./start.sh
```

## Production Deployment

### Using Docker

```bash
docker-compose up -d
```

### Manual Production Build

```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm start
```

## Support

- Check logs: `backend.log` and `frontend.log`
- See TESTING.md for detailed tests
- See TROUBLESHOOTING section above

---

**Ready to start? Run: `./start.sh`**
