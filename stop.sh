#!/bin/bash

echo "🛑 Stopping AREntity AI..."

# Kill processes by PID files
if [ -f .backend.pid ]; then
    kill $(cat .backend.pid) 2>/dev/null
    rm -f .backend.pid
    echo "✅ Backend stopped"
fi

if [ -f .frontend.pid ]; then
    kill $(cat .frontend.pid) 2>/dev/null
    rm -f .frontend.pid
    echo "✅ Frontend stopped"
fi

# Kill by port as backup
lsof -ti:3001 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null

echo "✅ All services stopped"
