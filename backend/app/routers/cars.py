from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form, Query
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from typing import Optional, List
import os
import uuid
from datetime import datetime
from pathlib import Path
from app.database import get_db
from app.schemas import CarCreate, CarUpdate, CarResponse, CarListResponse
from app.crud import (
    get_cars, get_car_count, get_car, create_car, update_car, delete_car
)
from app.auth import get_current_superuser
from app.config import settings
from app.models import User

router = APIRouter(prefix="/api/cars", tags=["车辆管理"])

UPLOAD_DIR = Path(settings.UPLOAD_DIR)
UPLOAD_DIR.mkdir(exist_ok=True)


ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp"}


def validate_image_file(file: UploadFile) -> None:
    if file.content_type not in settings.ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"不支持的文件类型。支持的类型: {settings.ALLOWED_IMAGE_TYPES}"
        )
    
    file_ext = Path(file.filename).suffix.lower() if file.filename else ""
    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"不支持的文件扩展名。支持的扩展名: {ALLOWED_EXTENSIONS}"
        )


def save_upload_file(file: UploadFile) -> str:
    validate_image_file(file)
    
    file_ext = Path(file.filename).suffix.lower() if file.filename else ".png"
    unique_filename = f"{uuid.uuid4()}{file_ext}"
    date_path = datetime.now().strftime("%Y/%m/%d")
    full_dir = UPLOAD_DIR / date_path
    full_dir.mkdir(parents=True, exist_ok=True)
    
    file_path = full_dir / unique_filename
    
    with open(file_path, "wb") as buffer:
        content = file.file.read()
        if len(content) > settings.MAX_UPLOAD_SIZE:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"文件太大。最大允许: {settings.MAX_UPLOAD_SIZE / 1024 / 1024} MB"
            )
        buffer.write(content)
    
    return f"/api/cars/images/{date_path}/{unique_filename}"


@router.get("", response_model=CarListResponse)
def list_cars(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    car_type: Optional[str] = Query(None, pattern="^(player|obstacle)$"),
    is_active: Optional[bool] = None,
    db: Session = Depends(get_db)
):
    cars = get_cars(db, skip=skip, limit=limit, car_type=car_type, is_active=is_active)
    total = get_car_count(db, car_type=car_type, is_active=is_active)
    return {"total": total, "items": cars}


@router.get("/{car_id}", response_model=CarResponse)
def get_car_by_id(car_id: int, db: Session = Depends(get_db)):
    car = get_car(db, car_id)
    if not car:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="车辆不存在"
        )
    return car


@router.post("", response_model=CarResponse, status_code=status.HTTP_201_CREATED)
def create_new_car(
    car: CarCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_superuser)
):
    return create_car(db, car)


@router.post("/upload", response_model=CarResponse)
async def upload_car_with_image(
    name: str = Form(...),
    car_type: str = Form(...),
    color: Optional[str] = Form(None),
    width: int = Form(50),
    height: int = Form(80),
    is_active: bool = Form(True),
    description: Optional[str] = Form(None),
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_superuser)
):
    image_url = save_upload_file(image)
    
    car = CarCreate(
        name=name,
        car_type=car_type,
        color=color,
        width=width,
        height=height,
        is_active=is_active,
        description=description
    )
    
    db_car = create_car(db, car)
    db_car.image_url = image_url
    db.commit()
    db.refresh(db_car)
    
    return db_car


@router.put("/{car_id}", response_model=CarResponse)
def update_car_by_id(
    car_id: int,
    car: CarUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_superuser)
):
    db_car = update_car(db, car_id, car)
    if not db_car:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="车辆不存在"
        )
    return db_car


@router.post("/{car_id}/upload-image", response_model=CarResponse)
async def upload_car_image(
    car_id: int,
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_superuser)
):
    db_car = get_car(db, car_id)
    if not db_car:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="车辆不存在"
        )
    
    image_url = save_upload_file(image)
    db_car.image_url = image_url
    db.commit()
    db.refresh(db_car)
    
    return db_car


@router.delete("/{car_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_car_by_id(
    car_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_superuser)
):
    success = delete_car(db, car_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="车辆不存在"
        )


@router.get("/images/{year}/{month}/{day}/{filename}")
def get_car_image(year: str, month: str, day: str, filename: str):
    image_path = UPLOAD_DIR / year / month / day / filename
    
    if not image_path.exists():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="图片不存在"
        )
    
    ext = image_path.suffix.lower()
    media_type = "image/jpeg"
    if ext == ".png":
        media_type = "image/png"
    elif ext == ".gif":
        media_type = "image/gif"
    elif ext == ".webp":
        media_type = "image/webp"
    
    return FileResponse(
        path=str(image_path),
        media_type=media_type
    )
