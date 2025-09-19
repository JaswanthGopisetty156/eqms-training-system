@echo off
echo.
echo 🎯 eQMS Application - GitHub Repository Setup
echo =============================================
echo.

echo 📊 Current Repository Status:
for /f "delims=" %%i in ('git branch --show-current') do echo - Branch: %%i
for /f %%i in ('git rev-list --count HEAD') do echo - Total commits: %%i
for /f "delims=" %%i in ('git log -1 --pretty^=format:"%%h - %%s (%%cr)"') do echo - Last commit: %%i
for /f %%i in ('git ls-files ^| find /c /v ""') do echo - Total files: %%i
echo.

echo 🔗 Commands to push to GitHub:
echo 1. Replace YOUR-USERNAME with your actual GitHub username
echo 2. Run these commands in order:
echo.
echo git remote add origin https://github.com/YOUR-USERNAME/eQMS-application.git
echo git remote -v
echo git push -u origin eQMS-Application
echo.
echo 🎉 Your eQMS Application will be live on GitHub!
echo.

pause