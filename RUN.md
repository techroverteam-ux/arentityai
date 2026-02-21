# Run AREntity AI

## Single Command Start

```bash
./start.sh
```

Or using npm:
```bash
npm start
```

## Stop Application

```bash
./stop.sh
```

Or using npm:
```bash
npm stop
```

## View Logs

```bash
# Backend logs
tail -f backend.log

# Frontend logs
tail -f frontend.log

# Or using npm
npm run logs:backend
npm run logs:frontend
```

## What start.sh Does

1. Checks for .env file
2. Kills existing processes on ports 3000/3001
3. Starts backend on port 3001
4. Waits for backend to be ready
5. Starts frontend on port 3000
6. Displays access URLs and PIDs

## Access

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## First Time Setup

```bash
./setup.sh
cp .env.example .env
nano .env  # Add your API key
./start.sh
```
