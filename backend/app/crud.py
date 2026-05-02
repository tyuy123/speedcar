from sqlalchemy.orm import Session
from sqlalchemy import desc, func
from typing import List, Optional
from app.models import User, Car, GameScore
from app.schemas import UserCreate, CarCreate, CarUpdate, GameScoreCreate
from app.auth import get_password_hash, verify_password


def get_user(db: Session, user_id: int) -> Optional[User]:
    return db.query(User).filter(User.id == user_id).first()


def get_user_by_username(db: Session, username: str) -> Optional[User]:
    return db.query(User).filter(User.username == username).first()


def get_user_by_email(db: Session, email: str) -> Optional[User]:
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, user: UserCreate) -> User:
    hashed_password = get_password_hash(user.password)
    db_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hashed_password,
        is_superuser=False
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def create_superuser(db: Session, user: UserCreate) -> User:
    hashed_password = get_password_hash(user.password)
    db_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hashed_password,
        is_superuser=True
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def authenticate_user(db: Session, username: str, password: str) -> Optional[User]:
    user = get_user_by_username(db, username)
    if not user:
        return None
    if not verify_password(password, user.hashed_password):
        return None
    return user


def get_cars(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    car_type: Optional[str] = None,
    is_active: Optional[bool] = None
) -> List[Car]:
    query = db.query(Car)
    if car_type:
        query = query.filter(Car.car_type == car_type)
    if is_active is not None:
        query = query.filter(Car.is_active == is_active)
    return query.order_by(desc(Car.created_at)).offset(skip).limit(limit).all()


def get_car_count(
    db: Session,
    car_type: Optional[str] = None,
    is_active: Optional[bool] = None
) -> int:
    query = db.query(func.count(Car.id))
    if car_type:
        query = query.filter(Car.car_type == car_type)
    if is_active is not None:
        query = query.filter(Car.is_active == is_active)
    return query.scalar()


def get_car(db: Session, car_id: int) -> Optional[Car]:
    return db.query(Car).filter(Car.id == car_id).first()


def create_car(db: Session, car: CarCreate) -> Car:
    db_car = Car(
        name=car.name,
        car_type=car.car_type,
        color=car.color,
        width=car.width,
        height=car.height,
        is_active=car.is_active,
        description=car.description
    )
    db.add(db_car)
    db.commit()
    db.refresh(db_car)
    return db_car


def update_car(db: Session, car_id: int, car: CarUpdate) -> Optional[Car]:
    db_car = get_car(db, car_id)
    if not db_car:
        return None
    
    update_data = car.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_car, key, value)
    
    db.commit()
    db.refresh(db_car)
    return db_car


def update_car_image(db: Session, car_id: int, image_url: str) -> Optional[Car]:
    db_car = get_car(db, car_id)
    if not db_car:
        db_car.image_url = image_url
        db.commit()
        db.refresh(db_car)
    return db_car


def delete_car(db: Session, car_id: int) -> bool:
    db_car = get_car(db, car_id)
    if db_car:
        db.delete(db_car)
        db.commit()
        return True
    return False


def get_game_scores(
    db: Session,
    skip: int = 0,
    limit: int = 100
) -> List[GameScore]:
    return db.query(GameScore).order_by(desc(GameScore.score)).offset(skip).limit(limit).all()


def get_leaderboard(
    db: Session,
    limit: int = 10
) -> List[GameScore]:
    return db.query(GameScore).order_by(desc(GameScore.score)).limit(limit).all()


def create_game_score(db: Session, score: GameScoreCreate) -> GameScore:
    db_score = GameScore(
        player_name=score.player_name,
        score=score.score,
        distance=score.distance,
        max_speed=score.max_speed
    )
    db.add(db_score)
    db.commit()
    db.refresh(db_score)
    return db_score


def get_high_score(db: Session) -> int:
    result = db.query(func.max(GameScore.score)).scalar()
    return result or 0
