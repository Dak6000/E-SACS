@echo off
echo ========================================
echo    Demarrage de l'application LuxBags
echo    (Version verifiee)
echo ========================================
echo.

echo [1/4] Verification du backend Django...
python test_backend.py
if %errorlevel% neq 0 (
    echo.
    echo ❌ Le backend Django n'est pas accessible
    echo    Demarrage du backend en cours...
    start "Backend Django" cmd /k "cd luxbags_backend && python manage.py runserver"
    echo    Attente du demarrage du backend...
    timeout /t 5 /nobreak >nul
    
    echo    Nouvelle verification...
    python test_backend.py
    if %errorlevel% neq 0 (
        echo ❌ Impossible de demarrer le backend
        echo    Verifiez que Django est installe et que le port 8000 est libre
        pause
        exit /b 1
    )
) else (
    echo ✅ Backend deja accessible
)

echo.
echo [2/4] Demarrage du frontend React...
start "Frontend React" cmd /k "cd luxbags-frontend && npm run dev"
timeout /t 3 /nobreak >nul

echo [3/4] Ouverture du navigateur...
timeout /t 2 /nobreak >nul
start http://localhost:5173

echo.
echo ========================================
echo    Application demarree avec succes !
echo ========================================
echo.
echo Backend Django: http://localhost:8000
echo Frontend React: http://localhost:5173
echo.
echo Pour tester le backend: python test_backend.py
echo.
echo Appuyez sur une touche pour fermer cette fenetre...
pause >nul

REM Nettoyage
del test_backend.py
