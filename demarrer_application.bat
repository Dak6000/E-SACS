@echo off
echo ========================================
echo    Demarrage de l'application LuxBags
echo ========================================
echo.

echo [1/3] Demarrage du backend Django...
start "Backend Django" cmd /k "cd luxbags_backend && python manage.py runserver"
timeout /t 3 /nobreak >nul

echo [2/3] Demarrage du frontend React...
start "Frontend React" cmd /k "cd luxbags-frontend && npm run dev"
timeout /t 3 /nobreak >nul

echo [3/3] Ouverture du navigateur...
timeout /t 2 /nobreak >nul
start http://localhost:5173

echo.
echo ========================================
echo    Application demarree !
echo ========================================
echo.
echo Backend Django: http://localhost:8000
echo Frontend React: http://localhost:5173
echo.
echo Appuyez sur une touche pour fermer cette fenetre...
pause >nul
