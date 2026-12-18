from fastapi import FastAPI

from app.core.exceptions import register_exception_handlers
from app.auth.router import router as auth_router

app = FastAPI(title="Sarvagya")

register_exception_handlers(app)

app.include_router(auth_router)

app.get("/health")
def check_api()-> dict:
    return {'response': 'Api is working'}
