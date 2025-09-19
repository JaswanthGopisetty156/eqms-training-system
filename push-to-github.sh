#!/bin/bash

# 🚀 eQMS Application - GitHub Push Commands
# Replace YOUR-USERNAME with your actual GitHub username

echo "🎯 eQMS Application - GitHub Repository Setup"
echo "============================================="
echo ""

# Show current repository status
echo "📊 Current Repository Status:"
echo "- Branch: $(git branch --show-current)"
echo "- Total commits: $(git rev-list --count HEAD)"
echo "- Last commit: $(git log -1 --pretty=format:'%h - %s (%cr)')"
echo "- Total files: $(git ls-files | wc -l)"
echo ""

echo "🔗 Commands to push to GitHub:"
echo "1. Replace YOUR-USERNAME with your actual GitHub username"
echo "2. Run these commands in order:"
echo ""
echo "git remote add origin https://github.com/YOUR-USERNAME/eQMS-application.git"
echo "git remote -v"
echo "git push -u origin eQMS-Application"
echo ""
echo "🎉 Your eQMS Application will be live on GitHub!"