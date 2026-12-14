"""Persistence model for API request usage events."""

from datetime import datetime

from beanie import Document
from pydantic import Field


class APIUsage(Document):
    api_id: str
    user_id: str
    endpoint: str
    status_code: int
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "api_usage"
