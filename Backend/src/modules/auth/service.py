"""Business rules and orchestration for authentication."""

from datetime import datetime, timedelta

from src.modules.auth import repository
from src.modules.auth.model import UserModel
from src.modules.auth.schema import LoginDTO, SignupDTO, VerifyOtpDTO
from src.services.send_mail_service import send_otp
from src.utils.generate_otp_util import generate_otp
from src.utils.jwt_util import create_access_token, create_refresh_token, decode_token


class UserAlreadyExistsError(Exception):
    """Raised when a signup email is already registered."""


class UserNotFoundError(Exception):
    """Raised when an authentication user cannot be found."""


class InvalidOtpError(Exception):
    """Raised when an OTP is invalid or expired."""


class InvalidRefreshTokenError(Exception):
    """Raised when a refresh token is invalid or expired."""


async def signup(payload: SignupDTO) -> None:
    email = str(payload.email)
    if await repository.find_user_by_email(email):
        raise UserAlreadyExistsError("Email already registered")

    otp = generate_otp()
    send_otp(email, otp)
    await repository.create_user(
        payload,
        otp,
        datetime.utcnow() + timedelta(minutes=5),
    )


async def login(payload: LoginDTO) -> None:
    user = await repository.find_user_by_email(str(payload.email))
    if not user:
        raise UserNotFoundError("User not found")

    otp = generate_otp()
    send_otp(str(user.email), otp)
    await repository.update_login_otp(
        user,
        otp,
        datetime.utcnow() + timedelta(minutes=5),
    )


async def verify_otp(payload: VerifyOtpDTO) -> tuple[UserModel, str, str]:
    user = await repository.find_user_by_email(str(payload.email))
    if (
        not user
        or user.otp != payload.otp
        or not user.expires_at
        or user.expires_at < datetime.utcnow()
    ):
        raise InvalidOtpError("Invalid or expired OTP")

    token_payload = {"sub": str(user.id), "role": user.role}
    access_token = create_access_token(token_payload)
    refresh_token = create_refresh_token(token_payload)
    await repository.clear_otp(user)
    return user, access_token, refresh_token


async def refresh_access_token(refresh_token: str) -> str:
    try:
        payload = decode_token(refresh_token)
    except Exception as error:
        raise InvalidRefreshTokenError("Invalid or expired refresh token") from error

    if payload.get("type") != "refresh" or not payload.get("sub"):
        raise InvalidRefreshTokenError("Invalid token type")

    user = await repository.find_user_by_id(payload["sub"])
    if not user:
        raise UserNotFoundError("User not found")

    return create_access_token({"sub": str(user.id)})
