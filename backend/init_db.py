from app.database import engine, Base, SessionLocal
from app.models import User, Car, GameScore
from app.crud import create_superuser, create_car
from app.schemas import UserCreate, CarCreate


def init_database():
    print("正在创建数据库表...")
    Base.metadata.create_all(bind=engine)
    print("数据库表创建完成!")
    
    db = SessionLocal()
    
    try:
        from app.crud import get_user_by_username
        
        admin_user = get_user_by_username(db, "admin")
        if not admin_user:
            print("正在创建默认管理员账户...")
            admin_create = UserCreate(
                username="admin",
                email="admin@speedcar.com",
                password="admin123"
            )
            create_superuser(db, admin_create)
            print("默认管理员账户已创建:")
            print("  用户名: admin")
            print("  密码: admin123")
            print("  邮箱: admin@speedcar.com")
        
        print("\n数据库初始化完成!")
        
    finally:
        db.close()


if __name__ == "__main__":
    init_database()
