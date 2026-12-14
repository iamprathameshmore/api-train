"""HTTP endpoints for authentication."""

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse

from src.model.common_response_model import CommonResponse
from src.modules.auth.schema import LoginDTO, SignupDTO, VerifyOtpDTO
from src.modules.auth.service import (
    InvalidOtpError,
    InvalidRefreshTokenError,
    UserAlreadyExistsError,
    UserNotFoundError,
    login,
    refresh_access_token,
    signup,
    verify_otp,
)

authRouter = APIRouter(prefix="/auth", tags=["auth"])


@authRouter.post("/signup", response_model=CommonResponse)
async def signup_endpoint(payload: SignupDTO):
    try:
        await signup(payload)
    except UserAlreadyExistsError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error

    return CommonResponse(success=True, message="OTP sent to email", data=None)


@authRouter.post("/login", response_model=CommonResponse)
async def login_endpoint(payload: LoginDTO):
    try:
        await login(payload)
    except UserNotFoundError as error:
        raise HTTPException(status_code=401, detail=str(error)) from error

    return CommonResponse(
        success=True,
        message="OTP sent to registered email",
        data=None,
    )


@authRouter.post("/verify", response_model=None)
async def verify_otp_endpoint(payload: VerifyOtpDTO):
    try:
        _, access_token, refresh_token = await verify_otp(payload)
    except InvalidOtpError as error:
        raise HTTPException(status_code=401, detail=str(error)) from error

    response = JSONResponse(
        content={
            "success": True,
            "message": "OTP verified",
            "data": {"access_token": access_token},
        }
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=True,
        samesite="strict",
        max_age=7 * 24 * 60 * 60,
    )
    return response


@authRouter.post("/refresh-token")
async def refresh_token_endpoint(request: Request):
    refresh_token = request.cookies.get("refresh_token")
    if not refresh_token:
        raise HTTPException(status_code=401, detail="Missing refresh token")

    try:
        access_token = await refresh_access_token(refresh_token)
    except InvalidRefreshTokenError as error:
        raise HTTPException(status_code=403, detail=str(error)) from error
    except UserNotFoundError as error:
        raise HTTPException(status_code=404, detail=str(error)) from error

    return {"success": True, "access_token": access_token}
