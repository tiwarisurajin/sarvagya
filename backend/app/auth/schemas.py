
from typing import Self, Literal, Annotated
from uuid import UUID
from pydantic import (BaseModel,
                      ConfigDict,
                      EmailStr,
                      Field,
                      field_validator,
                      model_validator,
                      TypeAdapter
                      )
from datetime import datetime

# =======================================
#  Registration schema
#=======================================================


class UserRegister(BaseModel):

    username : str = Field(min_length=3, max_length= 30)
    email : str = Field(max_length=255)
    password: str = Field(min_length=8, max_length=250)
    confirm_password: str = Field(min_length=8, max_length=250)

    
    @field_validator("password", "confirm_password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if not any(char.isalpha() for char in value):
            raise ValueError("Password must contain a letter")

        if not any(char.isdigit() for char in value):
            raise ValueError("Password must contain a number")

        if not any(not char.isalnum() for char in value):
            raise ValueError("Password must contain a symbol")

        return value

    @model_validator(mode="after")
    def password_validator(self) -> Self:
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match")
        return self

# =======================================
#   Login user
#=======================================================

class UserLogin(BaseModel):

    identifier: str = Field(min_length=3, max_length=255)
    password: str = Field(min_length=8, max_length=250)

class TokenResponse(BaseModel):
    access_token : str
    refresh_token: str
    token_type:  str

class UserResponse(BaseModel):

    id: UUID
    username: str
    email: EmailStr
    password_hash: str
    is_active: bool
    is_admin: bool
    subscribed: bool
    created_at : datetime

    model_config = ConfigDict(from_attributes=True)


# =======================================
# AuthResponse
#=======================================================
 
class AuthResponse(BaseModel):
    user: UserResponse
    access_token: str
    refresh_token: str
    token_type: str = "bearer"

