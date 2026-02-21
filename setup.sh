#!/bin/bash

echo "🚀 AREntity AI Setup"
echo "===================="

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit .env with your configuration"
fi

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env file with your LLM provider settings"
echo "2. Run backend: cd backend && npm run dev"
echo "3. Run frontend: cd frontend && npm run dev"
echo "4. Open http://localhost:3000"
