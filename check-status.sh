#!/bin/bash

echo "🔍 AREntity Status Check"
echo "========================"
echo ""

# Check backend
if lsof -i :3001 > /dev/null 2>&1; then
    echo "✅ Backend: Running on port 3001"
    PROVIDER=$(curl -s http://localhost:3001/health | grep -o '"provider":"[^"]*"' | cut -d'"' -f4)
    echo "🤖 LLM Provider: $PROVIDER"
else
    echo "❌ Backend: Not running"
fi

echo ""

# Check frontend
if lsof -i :3000 > /dev/null 2>&1; then
    echo "✅ Frontend: Running on port 3000"
else
    echo "❌ Frontend: Not running"
fi

echo ""
echo "📝 Current .env configuration:"
cat .env | grep -E "LLM_PROVIDER|GROQ_API_KEY|OPENROUTER_API_KEY|OLLAMA_MODEL"

echo ""
echo "💡 To switch to fast LLM:"
echo "   1. Get Groq key: https://console.groq.com/keys"
echo "   2. Update .env:"
echo "      LLM_PROVIDER=groq"
echo "      GROQ_API_KEY=gsk_xxxxx"
echo "   3. Restart: cd backend && npm run dev"
