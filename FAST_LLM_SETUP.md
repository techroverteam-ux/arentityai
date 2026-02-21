# Fast & Free LLM Setup Guide

Your MacBook is hanging because local Llama models are resource-intensive. Here are better options:

---

## ⚡ Option 1: Groq (RECOMMENDED - Fastest)

**Speed:** 500+ tokens/sec (10x faster than others)
**Cost:** FREE (14,400 requests/day)
**Setup Time:** 2 minutes

### Setup:
1. Get API key: https://console.groq.com/keys
2. Update `.env`:
```bash
LLM_PROVIDER=groq
GROQ_API_KEY=gsk_xxxxxxxxxxxxx
GROQ_MODEL=llama-3.1-8b-instant
```

### Available Models:
- `llama-3.1-8b-instant` (fastest, recommended)
- `llama-3.1-70b-versatile` (smarter, slower)
- `mixtral-8x7b-32768` (long context)

---

## 🌐 Option 2: OpenRouter (Free Cloud Models)

**Speed:** Fast (cloud-based)
**Cost:** FREE tier available
**Setup Time:** 3 minutes

### Setup:
1. Get API key: https://openrouter.ai/keys
2. Add $5 free credits (no card needed)
3. Update `.env`:
```bash
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
```

### Free Models Used:
- `deepseek/deepseek-chat` (best for code)
- `google/gemini-2.0-flash-exp:free` (fast)
- `meta-llama/llama-3.1-8b-instruct:free`

---

## 🚀 Quick Switch

```bash
# Stop current backend
# Update .env with one of the options above
cd backend
npm run dev
```

---

## Performance Comparison

| Provider | Speed | MacBook Load | Cost |
|----------|-------|--------------|------|
| **Groq** | ⚡⚡⚡⚡⚡ | None | Free |
| **OpenRouter** | ⚡⚡⚡⚡ | None | Free |
| Ollama (Llama) | ⚡ | 🔥 High | Free |

---

## Why Groq is Best:

✅ **500+ tokens/second** (fastest in the world)
✅ **Zero MacBook load** (cloud-based)
✅ **14,400 free requests/day**
✅ **No credit card needed**
✅ **Instant responses**

---

## Troubleshooting

**Groq API Key:**
```bash
# Test your key
curl https://api.groq.com/openai/v1/models \
  -H "Authorization: Bearer YOUR_KEY"
```

**OpenRouter API Key:**
```bash
# Test your key
curl https://openrouter.ai/api/v1/models \
  -H "Authorization: Bearer YOUR_KEY"
```

---

## Next Steps

1. Choose Groq (recommended) or OpenRouter
2. Get API key from links above
3. Update `.env` file
4. Restart backend: `cd backend && npm run dev`
5. Enjoy fast responses! 🚀
