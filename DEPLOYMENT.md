# Deployment Guide

## Local Development

```bash
./setup.sh
```

Edit `.env`:
```env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=your_key
PROJECT_PATH=./
```

Run:
```bash
cd backend && npm run dev &
cd frontend && npm run dev
```

## Docker Production

### Build Images

```bash
# Backend
docker build -f Dockerfile.backend -t arentity-backend ./backend

# Frontend
docker build -f Dockerfile.frontend -t arentity-frontend ./frontend
```

### Run with Docker Compose

```bash
docker-compose up -d
```

### Environment Variables

Create `.env`:
```env
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-xxxxx
PROJECT_PATH=/app/project
PORT=3001
```

## Cloud Deployment

### AWS EC2

```bash
# Install Docker
sudo yum update -y
sudo yum install docker -y
sudo service docker start

# Clone repo
git clone <repo-url>
cd AREntity

# Setup
cp .env.example .env
nano .env  # Edit configuration

# Run
docker-compose up -d

# Open ports: 3000, 3001
```

### DigitalOcean

```bash
# Create Droplet (Docker)
# SSH into droplet

git clone <repo-url>
cd AREntity
cp .env.example .env
nano .env

docker-compose up -d
```

### Heroku

**Backend:**
```bash
cd backend
heroku create arentity-backend
heroku config:set LLM_PROVIDER=openrouter
heroku config:set OPENROUTER_API_KEY=xxx
git push heroku main
```

**Frontend:**
```bash
cd frontend
heroku create arentity-frontend
git push heroku main
```

Update frontend API URL to backend Heroku URL.

## Kubernetes

```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: arentity-backend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: arentity-backend
  template:
    metadata:
      labels:
        app: arentity-backend
    spec:
      containers:
      - name: backend
        image: arentity-backend:latest
        ports:
        - containerPort: 3001
        env:
        - name: LLM_PROVIDER
          value: "openrouter"
        - name: OPENROUTER_API_KEY
          valueFrom:
            secretKeyRef:
              name: arentity-secrets
              key: api-key
---
apiVersion: v1
kind: Service
metadata:
  name: arentity-backend
spec:
  selector:
    app: arentity-backend
  ports:
  - port: 3001
    targetPort: 3001
  type: LoadBalancer
```

Deploy:
```bash
kubectl apply -f k8s/
```

## Monitoring

### Health Check

```bash
curl http://localhost:3001/health
```

### Logs

```bash
# Docker
docker-compose logs -f

# PM2
pm2 logs
```

## Scaling

### Horizontal

```bash
# Docker Compose
docker-compose up -d --scale backend=3
```

### Load Balancer

Use nginx:
```nginx
upstream backend {
    server localhost:3001;
    server localhost:3002;
    server localhost:3003;
}

server {
    listen 80;
    location /api {
        proxy_pass http://backend;
    }
}
```

## Security Checklist

- ✅ API keys in environment variables
- ✅ HTTPS enabled
- ✅ CORS configured
- ✅ Rate limiting
- ✅ Input validation
- ✅ No sensitive data in logs

## Backup

```bash
# Backup .env
cp .env .env.backup

# Backup project data
tar -czf backup.tar.gz backend/ frontend/ .env
```

## Updates

```bash
git pull
docker-compose down
docker-compose build
docker-compose up -d
```
