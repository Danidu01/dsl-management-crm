# Optional helper to create an initial admin user when running locally.
from .database import engine, SessionLocal
from .models import User, Contact, Base
from passlib.context import CryptContext

pwd = CryptContext(schemes=['bcrypt'], deprecated='auto')

def init():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    if not db.query(User).filter(User.email=='admin@dsl.local').first():
        admin = User(username='admin', email='admin@dsl.local', hashed_password=pwd.hash('adminpass'))
        db.add(admin)
        db.commit()
    db.close()

if __name__ == '__main__':
    init()
