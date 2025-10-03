from fastapi import FastAPI
from .database import engine, Base
from .auth import auth_router
from .routes import crm_router

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="DSL Management CRM")

app.include_router(auth_router, prefix="/auth")
app.include_router(crm_router, prefix="/contacts")

@app.get("/api/health")
def health():
    return {"status": "ok"}
