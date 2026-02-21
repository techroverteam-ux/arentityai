# Testing & Verification Guide

## Pre-Flight Checklist

### 1. Verify Installation

```bash
# Check Node.js
node --version  # Should be v18+

# Check npm
npm --version

# Check Docker (optional)
docker --version
docker-compose --version

# Check Ollama (if using local)
ollama --version
```

### 2. Setup Project

```bash
cd AREntity
./setup.sh
```

Expected output:
```
🚀 AREntity AI Setup
====================
📝 Creating .env file...
📦 Installing backend dependencies...
📦 Installing frontend dependencies...
✅ Setup complete!
```

### 3. Configure Environment

```bash
cp .env.example .env
nano .env
```

**For OpenRouter:**
```env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-your-key-here
PROJECT_PATH=./backend
PORT=3001
```

**For Ollama:**
```env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder
PROJECT_PATH=./backend
PORT=3001
```

## Testing Backend

### 1. Start Backend

```bash
cd backend
npm run dev
```

Expected output:
```
AREntity AI Backend running on port 3001
LLM Provider: openrouter
Project Path: ./backend
```

### 2. Test Health Endpoint

```bash
curl http://localhost:3001/health
```

Expected response:
```json
{
  "status": "ok",
  "provider": "openrouter"
}
```

### 3. Test Chat Endpoint

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What files are in this project?"}'
```

Expected response:
```json
{
  "response": "Based on the project context, this project contains..."
}
```

### 4. Test Project Reload

```bash
curl -X POST http://localhost:3001/api/reload-project
```

Expected response:
```json
{
  "message": "Project reloaded",
  "filesCount": 7
}
```

## Testing Frontend

### 1. Start Frontend

```bash
cd frontend
npm run dev
```

Expected output:
```
- ready started server on 0.0.0.0:3000
- Local: http://localhost:3000
```

### 2. Open Browser

Navigate to: http://localhost:3000

### 3. Visual Checks

- ✅ Dark theme loaded
- ✅ "AREntity AI" header visible
- ✅ Input box at bottom
- ✅ Send button enabled
- ✅ Welcome message displayed

### 4. Functional Tests

**Test 1: Send Message**
1. Type: "Hello"
2. Click Send
3. ✅ Message appears on right (blue)
4. ✅ Loading animation shows
5. ✅ Response appears on left (dark)

**Test 2: Copy Response**
1. Hover over AI response
2. Click copy icon
3. ✅ Text copied to clipboard

**Test 3: Auto Scroll**
1. Send multiple messages
2. ✅ Chat auto-scrolls to bottom

**Test 4: Error Handling**
1. Stop backend
2. Send message
3. ✅ Error message displayed

## Testing LLM Providers

### OpenRouter Test

```bash
# Set in .env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=your-key

# Restart backend
cd backend && npm run dev

# Test
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "List the main files"}'
```

✅ Should return response from OpenRouter

### Ollama Test

```bash
# Start Ollama
ollama serve

# Pull model
ollama pull deepseek-coder

# Set in .env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder

# Restart backend
cd backend && npm run dev

# Test
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Explain the server.ts file"}'
```

✅ Should return response from local Ollama

## Testing Docker

### 1. Build Images

```bash
docker build -f Dockerfile.backend -t arentity-backend ./backend
docker build -f Dockerfile.frontend -t arentity-frontend ./frontend
```

✅ Both should build successfully

### 2. Run with Docker Compose

```bash
docker-compose up -d
```

Expected output:
```
Creating network "arentity_default"
Creating arentity_backend_1  ... done
Creating arentity_frontend_1 ... done
```

### 3. Check Containers

```bash
docker-compose ps
```

Expected:
```
Name                State    Ports
backend_1          Up       0.0.0.0:3001->3001/tcp
frontend_1         Up       0.0.0.0:3000->3000/tcp
```

### 4. Test Services

```bash
# Backend
curl http://localhost:3001/health

# Frontend
curl http://localhost:3000
```

### 5. View Logs

```bash
docker-compose logs -f
```

### 6. Stop Services

```bash
docker-compose down
```

## Integration Tests

### Test 1: Full Flow

1. Start backend
2. Start frontend
3. Open http://localhost:3000
4. Ask: "What is this project about?"
5. ✅ Receives contextual answer

### Test 2: Project Context

1. Ask: "List all TypeScript files"
2. ✅ Lists actual .ts files from project
3. Ask: "Explain the LLMProvider interface"
4. ✅ Explains based on actual code

### Test 3: Code Understanding

1. Ask: "How does the RAG service work?"
2. ✅ Explains RAGService.ts functionality
3. Ask: "What does the ProjectLoader do?"
4. ✅ Explains ProjectLoader.ts

### Test 4: Provider Switching

1. Use OpenRouter
2. Ask question
3. ✅ Get response
4. Switch to Ollama in .env
5. Restart backend
6. Ask same question
7. ✅ Get response from Ollama

## Performance Tests

### Response Time

```bash
time curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}'
```

Expected: < 5 seconds (depends on LLM)

### Concurrent Requests

```bash
# Install apache bench
brew install apache-bench

# Test
ab -n 10 -c 2 -p request.json -T application/json \
  http://localhost:3001/api/chat
```

✅ Should handle concurrent requests

## Error Scenarios

### Test 1: Missing API Key

```bash
# Remove OPENROUTER_API_KEY from .env
# Restart backend
# Send message
```

✅ Should return error: "OPENROUTER_API_KEY not set"

### Test 2: Invalid Project Path

```bash
# Set PROJECT_PATH=/invalid/path in .env
# Restart backend
# Send message
```

✅ Should handle gracefully

### Test 3: Ollama Not Running

```bash
# Stop Ollama
# Set LLM_PROVIDER=ollama
# Send message
```

✅ Should return connection error

### Test 4: Empty Message

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": ""}'
```

✅ Should return: "Message is required"

## Security Tests

### Test 1: CORS

```bash
curl -H "Origin: http://evil.com" \
  -H "Access-Control-Request-Method: POST" \
  -X OPTIONS http://localhost:3001/api/chat
```

✅ Should allow (dev mode) or block (production)

### Test 2: Large Payload

```bash
# Create 20MB file
dd if=/dev/zero of=large.json bs=1M count=20

# Try to send
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d @large.json
```

✅ Should reject (10MB limit)

### Test 3: API Key Exposure

```bash
# Check frontend source
curl http://localhost:3000 | grep -i "api"
```

✅ Should NOT contain API keys

## Troubleshooting Tests

### Backend Won't Start

```bash
# Check port
lsof -i :3001

# Check .env
cat .env

# Check logs
cd backend && npm run dev
```

### Frontend Won't Start

```bash
# Check port
lsof -i :3000

# Check dependencies
cd frontend && npm install

# Check logs
npm run dev
```

### No LLM Response

```bash
# Test OpenRouter
curl https://openrouter.ai/api/v1/models \
  -H "Authorization: Bearer $OPENROUTER_API_KEY"

# Test Ollama
curl http://localhost:11434/api/tags
```

## Success Criteria

✅ Backend starts without errors
✅ Frontend loads in browser
✅ Health check returns 200
✅ Chat endpoint returns responses
✅ UI is responsive and functional
✅ LLM provider switching works
✅ Project context is loaded
✅ Docker deployment works
✅ Error handling is graceful
✅ Security measures in place

## Automated Test Script

```bash
#!/bin/bash

echo "🧪 Running AREntity AI Tests"

# Test backend health
echo "Testing backend health..."
curl -s http://localhost:3001/health | grep "ok" && echo "✅ Backend healthy" || echo "❌ Backend failed"

# Test chat endpoint
echo "Testing chat endpoint..."
curl -s -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "test"}' | grep "response" && echo "✅ Chat working" || echo "❌ Chat failed"

# Test frontend
echo "Testing frontend..."
curl -s http://localhost:3000 | grep "AREntity" && echo "✅ Frontend working" || echo "❌ Frontend failed"

echo "🎉 Tests complete!"
```

Save as `test.sh` and run:
```bash
chmod +x test.sh
./test.sh
```

---

## Final Verification

Before deployment, verify:

- [ ] All tests pass
- [ ] No console errors
- [ ] API keys configured
- [ ] Project path correct
- [ ] LLM provider working
- [ ] UI responsive
- [ ] Docker builds
- [ ] Documentation complete

**Status: READY FOR PRODUCTION ✅**
