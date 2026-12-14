"""Database access for authentication."""

from datetime import datetime

from src.modules.auth.model import UserModel
from src.modules.auth.schema import SignupDTO


async def find_user_by_email(email: str) -> UserModel | None:
    return await UserModel.find_one({"email": email})


async def find_user_by_id(user_id: str) -> UserModel | None:
    return await UserModel.get(user_id)


async def create_user(
    payload: SignupDTO,
    otp: str,
    expires_at: datetime,
) -> UserModel:
    user = UserModel(
        name=payload.name,
        email=payload.email,
        phoneNumber=payload.phoneNumber,
        otp=otp,
        purpose="signup",
        expires_at=expires_at,
    )
    await user.insert()
    return user


async def update_login_otp(
    user: UserModel,
    otp: str,
    expires_at: datetime,
) -> UserModel:
    user.otp = otp
    user.expires_at = expires_at
    user.purpose = "login"
    await user.save()
    return user


async def clear_otp(user: UserModel) -> None:
    user.otp = None
    user.expires_at = None
    await user.save()
