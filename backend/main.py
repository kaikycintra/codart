from pathlib import Path
from fastapi import FastAPI

app = FastAPI()

# 1. Mount your API routes FIRST
@app.get("/api/status")
def api_routes():
    return {"status": "running"}


PROJECT_ROOT = Path(__file__).parent.parent
DIST_DIR = PROJECT_ROOT / "codart-front" / "dist"

app.frontend(
    "/", 
    directory=str(DIST_DIR), 
    fallback="index.html", 
)