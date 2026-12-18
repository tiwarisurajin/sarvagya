from fastapi import APIRouter, status, Depends,HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.auth.services import AuthService
from app.users.repository import UserRepository
from app.core.database import get_db
from app.auth.schemas  import (
    AuthResponse,
    UserRegister,
    UserLogin,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post(
    "/register",
    status_code=status.HTTP_201_CREATED,
    response_model=AuthResponse
)
async def register_user(
    payload: UserRegister,
    db: AsyncSession = Depends(get_db)
) -> AuthResponse:

    user_repository = UserRepository(db)
    auth_service = AuthService(user_repository)
    return await auth_service.register_user(payload=payload)



@router.post(
    "/login", 
    status_code=status.HTTP_200_OK,
    response_model=AuthResponse
    )
async def login_user(
    payload : UserLogin,
    db: AsyncSession= Depends(get_db)
)-> AuthResponse:

    user_repository = UserRepository(db)
    auth_service = AuthService(user_repository)
    return await auth_service.login_user(payload=payload)



