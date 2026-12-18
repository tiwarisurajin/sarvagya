from sqlalchemy.ext.asyncio import AsyncSession
from app.users.models import User
from uuid  import UUID
from sqlalchemy import select
# =======================================
#     Register User in DataBase
#=======================================================

class UserRepository():
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_user(
            self,
            username: str,
            email: str,
            password_hash: str
    ) -> User:
        new_user = User(
             username=username,
            email=email,
            password_hash=password_hash
        )
        self.db.add(new_user)
        await self.db.commit()
        await self.db.refresh(new_user)
        return new_user


# =======================================
#   Get User from database
#=======================================================

    async def get_user_by_id(self, id : UUID )-> User | None :
        stmt = select(User).where(User.id == id)
        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()


    async def get_user_by_email(self, email : str )-> User | None :
        stmt = select(User).where(User.email == email)
        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()


    async def get_user_by_username(self, username : str )-> User | None :
            stmt = select(User).where(User.username == username)
            result = await self.db.execute(stmt)
            return result.scalar_one_or_none()

    
# =======================================
#     Update User
#=======================================================
        