import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

# Берём строку подключения из переменной окружения.
# Если её нет — используем значения по умолчанию (для Docker).
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg2://bpuser:bppass@db:5432/bpdiary",
)

engine = create_engine(DATABASE_URL, echo=True)

SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)


class Base(DeclarativeBase):
    pass


def get_db():
    """
    FastAPI-зависимость: одна сессия базы данных на один HTTP-запрос.
    После ответа сессия автоматически закрывается.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
