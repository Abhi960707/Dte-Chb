# DTE Recruitment Portal — Local Setup Guide

## Project Overview
- **Frontend**: React + Vite + TailwindCSS (Port 5173)
- **Backend**: Python FastAPI + PostgreSQL (Port 8000)
- **Database**: PostgreSQL — `chb_portal` database

---

## ✅ What Was Fixed

| File | Change |
|------|--------|
| `e:\DTE\dteapp\.env` | Fixed `VITE_API_URL` — was pointing to expired ngrok URL, now points to `http://localhost:8000/api` |
| `e:\DTE\dteapp\backend\.env` | **Created** — this file was missing! Added DB connection, JWT secret, CORS config |

---

## 🔧 Prerequisites

### 1. Python (for Backend)
Python is **not installed** on this system. Install it first:

1. Download Python 3.11+ from https://python.org/downloads
2. ✅ Check **"Add Python to PATH"** during installation
3. Verify: open PowerShell → `python --version`

### 2. PostgreSQL
PostgreSQL must be running with:
- **User**: `postgres`
- **Password**: `Amey@p4444`
- **Database**: `chb_portal`
- **Port**: `5432`

### 3. Install Python Dependencies (one time)
```powershell
cd E:\DTE\dteapp\backend
pip install -r requirements.txt
```

---

## 🚀 Running the App

### Option A — Use the startup script (recommended)
```powershell
cd E:\DTE\dteapp
.\start.ps1
```

### Option B — Run manually in separate terminals

**Terminal 1 — Backend:**
```powershell
cd E:\DTE\dteapp\backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 — Frontend:**
```powershell
cd E:\DTE\dteapp
node node_modules\vite\bin\vite.js --port 5173
```

---

## 🌐 Access URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| API Docs (Swagger) | http://localhost:8000/docs |

---

## 🗄️ Environment Files

### `E:\DTE\dteapp\.env` (Frontend)
```env
VITE_APP_NAME="DTE Recruitment Portal"
VITE_API_URL="http://localhost:8000/api"
VITE_MOCK_API=false
```

### `E:\DTE\dteapp\backend\.env` (Backend)
```env
DATABASE_URL=postgresql://postgres:Amey%40p4444@localhost:5432/chb_portal
SECRET_KEY=dte-secret-key-change-in-production-2024
ENV=dev
CORS_ORIGINS=http://localhost:5173,http://localhost:5174
ENABLE_LLM=false
```

---

## 🔑 Notes
- The `%40` in the DB URL is the URL-encoded form of `@` (required by PostgreSQL driver)
- The backend was using **PostgreSQL** (not MongoDB) — the `chbdtedb` in MongoDB Compass belongs to the ProductApi project
