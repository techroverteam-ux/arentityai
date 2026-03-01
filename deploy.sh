#!/bin/bash

echo "🚀 AREntity AI - Quick Deploy to GitHub"
echo "========================================"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add all files
echo "📝 Adding files..."
git add .

# Commit
echo "💾 Committing changes..."
read -p "Enter commit message (default: 'Deploy AREntity AI'): " commit_msg
commit_msg=${commit_msg:-"Deploy AREntity AI"}
git commit -m "$commit_msg"

# Set main branch
echo "🌿 Setting main branch..."
git branch -M main

# Check if remote exists
if git remote | grep -q origin; then
    echo "✅ Remote 'origin' already exists"
else
    echo "🔗 Adding remote..."
    git remote add origin git@github.com-techrover:techroverteam-ux/arentityai.git
fi

# Push
echo "⬆️  Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Successfully pushed to GitHub!"
echo ""
echo "📋 Next Steps:"
echo "1. Go to https://vercel.com"
echo "2. Click 'New Project'"
echo "3. Import: techroverteam-ux/arentityai"
echo "4. Add environment variables (see DEPLOYMENT.md)"
echo "5. Deploy!"
echo ""
echo "🎉 Your app will be live at: https://arentityai.vercel.app"
