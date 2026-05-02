from sqlalchemy import Column, Integer, String, DateTime, Boolean, Enum, Text
from sqlalchemy.sql import func
from app.database import Base
import enum


class CarType(str, enum.Enum):
    PLAYER = "player"
    OBSTACLE = "obstacle"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True)
    is_superuser = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class Car(Base):
    __tablename__ = "cars"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    car_type = Column(String(20), nullable=False)
    image_url = Column(String(500), nullable=True)
    color = Column(String(20), nullable=True)
    width = Column(Integer, default=50)
    height = Column(Integer, default=80)
    is_active = Column(Boolean, default=True)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class GameScore(Base):
    __tablename__ = "game_scores"

    id = Column(Integer, primary_key=True, index=True)
    player_name = Column(String(100), nullable=True)
    score = Column(Integer, nullable=False)
    distance = Column(Integer, nullable=False)
    max_speed = Column(Integer, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
