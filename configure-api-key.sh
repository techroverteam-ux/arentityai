#!/bin/bash

echo "🔑 AREntity AI - API Key Setup"
echo "================================"
echo ""
echo "You need an OpenRouter API key to use AREntity AI."
echo ""
echo "📋 Steps to get your FREE API key:"
echo ""
echo "1. Visit: https://openrouter.ai"
echo "2. Click 'Sign In' (use Google/GitHub/Email)"
echo "3. Go to: https://openrouter.ai/keys"
echo "4. Click 'Create Key'"
echo "5. Copy the key (starts with sk-or-v1-)"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
read -p "Enter your OpenRouter API key: " api_key
echo ""

if [ -z "$api_key" ]; then
    echo "❌ No API key provided"
    exit 1
fi

# Update .env file
cat > .env << EOF
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=$api_key
PROJECT_PATH=../
PORT=3001
EOF

echo "✅ API key saved to .env"
echo ""
echo "🔄 Restarting services..."
./stop.sh 2>/dev/null
sleep 2
./start.sh

echo ""
echo "✅ Done! Open http://localhost:3000"
