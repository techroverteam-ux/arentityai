# AREntity AI - Deployment Guide

## 🚀 Deploy to GitHub & Vercel

### Step 1: Push to GitHub

```bash
cd /Users/ashokverma/Documents/Hackethon4.O/AREntity

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - AREntity AI"

# Set main branch
git branch -M main

# Add remote
git remote add origin git@github.com:techroverteam-ux/arentityai.git

# Push
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Option A: Vercel CLI (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

#### Option B: Vercel Dashboard
1. Go to https://vercel.com
2. Click "New Project"
3. Import from GitHub: `techroverteam-ux/arentityai`
4. Configure:
   - Framework: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `frontend/.next`

### Step 3: Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

```env
# LLM Provider (choose one)
LLM_PROVIDER=groq
GROQ_API_KEY=your_groq_api_key_here

# OR
LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=your_openrouter_api_key_here

# OR
LLM_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=deepseek-coder

# Node Environment
NODE_ENV=production

# Port (optional)
PORT=3001
```

### Step 4: Build Configuration

Ensure `package.json` has build scripts:

**Root package.json:**
```json
{
  "scripts": {
    "build": "npm run build:frontend && npm run build:backend",
    "build:frontend": "cd frontend && npm install && npm run build",
    "build:backend": "cd backend && npm install && npm run build",
    "start": "npm run start:backend & npm run start:frontend",
    "start:frontend": "cd frontend && npm start",
    "start:backend": "cd backend && npm start"
  }
}
```

### Step 5: Verify Deployment

After deployment, test:
- Frontend: `https://your-app.vercel.app`
- Backend API: `https://your-app.vercel.app/api/health`

---

## 🔧 Local Development

```bash
# Install dependencies
npm install

# Start development
npm run dev
# OR
./start.sh

# Stop servers
./stop.sh
```

---

## 📦 Project Structure

```
AREntity/
├── frontend/          # Next.js frontend
├── backend/           # Express backend
├── sdk/              # SDK package
├── vercel.json       # Vercel config
├── .gitignore        # Git ignore
└── package.json      # Root package
```

---

## 🌐 URLs After Deployment

- **Production**: https://arentityai.vercel.app
- **API**: https://arentityai.vercel.app/api
- **GitHub**: https://github.com/techroverteam-ux/arentityai

---

## 🐛 Troubleshooting

### Build Fails
- Check Node version: `node -v` (should be 18+)
- Clear cache: `rm -rf node_modules .next && npm install`

### API Not Working
- Verify environment variables in Vercel
- Check API endpoint: `/api/health`

### Frontend Not Loading
- Check build logs in Vercel dashboard
- Verify Next.js config

---

## 📝 Post-Deployment Checklist

- [ ] GitHub repository created
- [ ] Code pushed to main branch
- [ ] Vercel project created
- [ ] Environment variables set
- [ ] Build successful
- [ ] Frontend accessible
- [ ] API endpoints working
- [ ] LLM provider configured
- [ ] Test chat functionality
- [ ] Test role-based access
- [ ] Test project analysis

---

## 🎉 Success!

Your AREntity AI is now live at: **https://arentityai.vercel.app**

Share with your team and start analyzing projects!
