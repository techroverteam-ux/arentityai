# 🚀 Get Your FREE Groq API Key (2 Minutes)

## Step 1: Sign Up
1. Go to: **https://console.groq.com**
2. Click "Sign Up" or "Get Started"
3. Sign up with Google/GitHub (fastest) or email

## Step 2: Get API Key
1. After login, go to: **https://console.groq.com/keys**
2. Click "Create API Key"
3. Give it a name (e.g., "AREntity")
4. Click "Submit"
5. **COPY the key** (starts with `gsk_...`)

## Step 3: Update Your .env File

Open `.env` file in AREntity folder and replace with:

```env
LLM_PROVIDER=groq
GROQ_API_KEY=gsk_paste_your_key_here
GROQ_MODEL=llama-3.1-8b-instant
PROJECT_PATH=../
PORT=3001
```

## Step 4: Restart Backend

```bash
cd backend
npm run dev
```

## ✅ Done!

Your AREntity will now use Groq (super fast & free):
- ⚡ 500+ tokens/second
- 🆓 14,400 requests/day FREE
- 💻 Zero MacBook load

---

## Troubleshooting

**Can't access console.groq.com?**
- Try incognito mode
- Use VPN if blocked in your region

**API key not working?**
```bash
# Test your key:
curl https://api.groq.com/openai/v1/models \
  -H "Authorization: Bearer gsk_your_key_here"
```

**Still slow?**
- Make sure you saved `.env` file
- Restart backend: `cd backend && npm run dev`
- Check status: `./check-status.sh`

---

## Alternative: OpenRouter (Also Fast & Free)

If Groq doesn't work, use OpenRouter:

1. Go to: **https://openrouter.ai/keys**
2. Sign up and get API key
3. Update `.env`:
```env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-your_key_here
```

---

Need help? Check `FAST_LLM_SETUP.md` for more details.
