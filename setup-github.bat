@echo off
echo.
echo 🎯 eQMS Training Management System - GitHub Setup
echo =================================================
echo.

REM Check if we're in a git repository
if not exist ".git" (
    echo ❌ Error: Not in a git repository
    echo Please run this script from the project root directory
    pause
    exit /b 1
)

echo 📝 Current git status:
git status --porcelain

echo.
echo 📊 Repository statistics:
for /f %%i in ('git ls-files ^| find /c /v ""') do echo - Total files committed: %%i
for /f "delims=" %%i in ('git log -1 --pretty^=format:"%%h - %%s (%%cr)"') do echo - Last commit: %%i
echo.

echo 🔗 To connect to GitHub:
echo 1. Create a new repository on GitHub.com
echo 2. Repository name: eqms-training-management-system
echo 3. Description: 🎯 Complete eQMS Training Management System with role-based authentication, professional dashboards, and comprehensive training modules
echo 4. Don't initialize with README, .gitignore, or license
echo.

echo 5. Copy your repository URL and run:
echo    git remote add origin https://github.com/YOUR-USERNAME/eqms-training-management-system.git
echo    git remote -v
echo    git push -u origin master
echo.

echo 🎉 Your project is ready for GitHub!
echo.
echo 📋 Project Summary:
echo - ✅ Frontend: Next.js 15.5.3 with TypeScript
echo - ✅ Backend: Node.js/Express with MongoDB
echo - ✅ Authentication: JWT with role-based access
echo - ✅ UI: Professional dashboards with unique themes
echo - ✅ Features: Complete training management system
echo - ✅ Documentation: Comprehensive README
echo - ✅ Git: Repository initialized with professional commit
echo.
echo 🚀 Ready for deployment and collaboration!
echo.
pause