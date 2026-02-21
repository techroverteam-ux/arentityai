# Getting OpenRouter API Key

## Step 1: Sign Up

1. Go to https://openrouter.ai
2. Click "Sign In" or "Get Started"
3. Sign up with Google, GitHub, or Email

## Step 2: Get API Key

1. After login, go to https://openrouter.ai/keys
2. Click "Create Key"
3. Give it a name (e.g., "AREntity AI")
4. Copy the API key (starts with `sk-or-v1-`)

## Step 3: Add to .env

```bash
cd AREntity
nano .env
```

Update the line:
```env
OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
```

Save and exit (Ctrl+X, Y, Enter)

## Step 4: Restart Backend

```bash
./stop.sh
./start.sh
```

## Free Tier

OpenRouter offers free tier with:
- Model: deepseek/deepseek-coder
- No credit card required
- Rate limits apply

## Alternative: Use Ollama (100% Free)

If you prefer local LLM:

```bash
# Install Ollama
# Visit https://ollama.ai

# Pull model
ollama pull deepseek-coder

# Update .env
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder

# Restart
./start.sh
```

## Verify Setup

```bash
curl http://localhost:3001/health
```

Should return:
```json
{"status":"ok","provider":"openrouter"}
```
