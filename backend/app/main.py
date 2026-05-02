from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.database import engine, Base, init_db
from app.routers import auth, cars, scores
from app.config import settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    
    from sqlalchemy.orm import Session
    from app.models import User
    from app.crud import get_user_by_username, create_superuser
    from app.schemas import UserCreate
    
    db = Session(bind=engine)
    try:
        admin_user = get_user_by_username(db, "admin")
        if not admin_user:
            admin_create = UserCreate(
                username="admin",
                email="admin@speedcar.com",
                password="admin123"
            )
            create_superuser(db, admin_create)
            print("默认管理员账户已创建: admin / admin123")
    finally:
        db.close()
    
    yield


app = FastAPI(
    title="Speed Car API",
    description="极速赛车游戏后端API",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(cars.router)
app.include_router(scores.router)


@app.get("/")
def root():
    return {
        "message": "Welcome to Speed Car API",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
