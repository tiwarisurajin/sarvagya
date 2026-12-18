from app.auth.security import Security
from uuid import UUID
from typing import Literal
from app.users.repository import UserRepository
from app.auth.schemas import (
    UserLogin,
    UserRegister,
    UserResponse,
    TokenResponse,
    AuthResponse  
    )
from app.auth.exceptions import (
    EmailAlreadyRegisteredError,
    UsernameAlreadyRegisteredError,
    InvalidCredentialsError,
    
)
from app.auth.tokens import (
    create_access_token,
    create_refresh_token
)



class AuthService():
    def __init__(
            self, 
            user_repo: UserRepository
     ) : 
        self.user_repo = user_repo


    # =========================
    #  Registration Serivce
    #=======================================================
    
    async def register_user(
            self, 
            payload : UserRegister
        )-> AuthResponse:
        existing_username= await self.user_repo.get_user_by_username(
            username=payload.username
        )
        if existing_username:
            raise UsernameAlreadyRegisteredError

        existing_email = await self.user_repo.get_user_by_email(
            email= payload.email
        )
        if  existing_email:
            raise EmailAlreadyRegisteredError

        password_hash = Security.hash_password(payload.password)

        new_user= await self.user_repo.create_user(
            username=payload.username,
            email=payload.email,
            password_hash=password_hash
        )

        user_id: UUID = new_user.id

        access_token = create_access_token(user_id=user_id)
        refresh_token = create_refresh_token(user_id=user_id)

        return AuthResponse(
            user=UserResponse.model_validate(new_user),
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
        )


    # =======================================
    #  Login User
    #=======================================================

    async def login_user(
            self, 
            payload: UserLogin
    )-> AuthResponse :

        if "@" in payload.identifier:
            user = await self.user_repo.get_user_by_email(
            email= payload.identifier
        )
        else : 
            user = await self.user_repo.get_user_by_username(
                username= payload.identifier
            )   
        if not user :
            raise InvalidCredentialsError

        verify_password = Security.verify_password(
            payload.password,
            user.password_hash
        )
        
        if not verify_password :
            raise InvalidCredentialsError

        user_id : UUID = user.id
        access_token = create_access_token(user_id=user_id)
        refresh_token = create_refresh_token(user_id=user_id)

        return AuthResponse(
            user=UserResponse.model_validate(user),
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
        )

    

        