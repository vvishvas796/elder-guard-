# ELDER GUARD Backend

FastAPI backend for the ELDER GUARD React/Vite frontend.

## Run on Windows PowerShell

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

API: http://127.0.0.1:8000
Docs: http://127.0.0.1:8000/docs
