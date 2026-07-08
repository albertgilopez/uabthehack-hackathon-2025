from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

app = FastAPI()

# Full path to the 'dist' folder
frontend_dist = os.path.join(os.path.dirname(__file__), "..", "dist")

# Mount the static assets
app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dist, "assets")), name="assets")

# Serve index.html at root
@app.get("/")
def read_index():
    return FileResponse(os.path.join(frontend_dist, "index.html"))

# Catch-all route for SPAs
@app.get("/{full_path:path}")
def catch_all(full_path: str):
    return FileResponse(os.path.join(frontend_dist, "index.html"))