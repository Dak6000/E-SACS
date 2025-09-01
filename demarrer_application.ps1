# Script PowerShell pour démarrer l'application LuxBags
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    Demarrage de l'application LuxBags" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[1/3] Demarrage du backend Django..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd luxbags_backend; python manage.py runserver" -WindowStyle Normal
Start-Sleep -Seconds 3

Write-Host "[2/3] Demarrage du frontend React..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd luxbags-frontend; npm run dev" -WindowStyle Normal
Start-Sleep -Seconds 3

Write-Host "[3/3] Ouverture du navigateur..." -ForegroundColor Yellow
Start-Sleep -Seconds 2
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "    Application demarree !" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend Django: http://localhost:8000" -ForegroundColor White
Write-Host "Frontend React: http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "Appuyez sur une touche pour fermer cette fenetre..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
