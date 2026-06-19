# ─────────────────────────────────────────────────────
#  DTE App — Start All (Frontend + Backend)
#  Run from: E:\DTE\dteapp\
# ─────────────────────────────────────────────────────
$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$BACKEND = Join-Path $ROOT "backend"
$FRONTEND = Join-Path $ROOT "frontend"
Write-Host ""
Write-Host "╔══════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║    DTE Recruitment Portal — Startup      ║" -ForegroundColor Cyan
Write-Host "╚══════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# ─── Check Python ────────────────────────────────────
$python = Get-Command uvicorn -ErrorAction SilentlyContinue
if (-not $python) {
    Write-Host "⚠️  uvicorn not found in PATH." -ForegroundColor Yellow
    Write-Host "    Make sure Python and requirements are installed:" -ForegroundColor Yellow
    Write-Host "    cd $BACKEND" -ForegroundColor White
    Write-Host "    pip install -r requirements.txt" -ForegroundColor White
    Write-Host ""
}

# ─── Start Backend ────────────────────────────────────
Write-Host "🐍 Starting FastAPI backend (port 8000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$BACKEND'; uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

Start-Sleep -Seconds 2

# ─── Start Frontend ───────────────────────────────────
Write-Host "⚛️  Starting React frontend (port 5173)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$FRONTEND'; npm run dev"

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "✅ Both servers started!" -ForegroundColor Green
Write-Host ""
Write-Host "   Frontend → http://localhost:5173" -ForegroundColor Cyan
Write-Host "   Backend  → http://localhost:8000" -ForegroundColor Cyan
Write-Host "   API Docs → http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host ""
