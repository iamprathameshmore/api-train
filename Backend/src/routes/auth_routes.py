"""Backward-compatible import for the authentication router."""

from src.modules.auth.controller import authRouter

__all__ = ["authRouter"]
