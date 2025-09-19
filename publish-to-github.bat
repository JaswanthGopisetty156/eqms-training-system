@echo off
echo.
echo ========================================
echo  Publishing eQMS Application to GitHub
echo ========================================
echo.

echo Checking git status...
git status

echo.
echo Pushing to GitHub repository...
git push -u origin eQMS-Application

echo.
if %ERRORLEVEL% EQU 0 (
    echo ✅ Successfully published to GitHub!
    echo 🔗 Repository URL: https://github.com/JaswanthGopisetty156/eQMS-Application
    echo 🌿 Branch: eQMS-Application
) else (
    echo ❌ Failed to push to GitHub.
    echo Please ensure:
    echo 1. Repository exists on GitHub: https://github.com/JaswanthGopisetty156/eQMS-Application
    echo 2. You have proper authentication set up
    echo 3. You have push permissions to the repository
)

echo.
pause