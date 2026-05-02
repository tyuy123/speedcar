from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr


class UserCreate(UserBase):
    password: str = Field(..., min_length=6, max_length=100)


class UserLogin(BaseModel):
    username: str
    password: str


class UserResponse(UserBase):
    id: int
    is_active: bool
    is_superuser: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    username: Optional[str] = None
    user_id: Optional[int] = None


class CarBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    car_type: str = Field(..., pattern="^(player|obstacle)$")
    color: Optional[str] = Field(None, max_length=20)
    width: int = Field(50, ge=10, le=500)
    height: int = Field(80, ge=10, le=500)
    is_active: bool = True
    description: Optional[str] = None


class CarCreate(CarBase):
    pass


class CarUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    car_type: Optional[str] = Field(None, pattern="^(player|obstacle)$")
    color: Optional[str] = Field(None, max_length=20)
    width: Optional[int] = Field(None, ge=10, le=500)
    height: Optional[int] = Field(None, ge=10, le=500)
    is_active: Optional[bool] = None
    description: Optional[str] = None


class CarResponse(CarBase):
    id: int
    image_url: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class CarListResponse(BaseModel):
    total: int
    items: List[CarResponse]


class GameScoreBase(BaseModel):
    player_name: Optional[str] = Field(None, max_length=100)
    score: int = Field(..., ge=0)
    distance: int = Field(..., ge=0)
    max_speed: Optional[int] = Field(None, ge=0)


class GameScoreCreate(GameScoreBase):
    pass


class GameScoreResponse(GameScoreBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class LeaderboardItem(BaseModel):
    rank: int
    player_name: Optional[str]
    score: int
    distance: int
    max_speed: Optional[int]
    created_at: datetime


class LeaderboardResponse(BaseModel):
    total: int
    items: List[LeaderboardItem]
