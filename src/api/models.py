from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import String, Boolean, ForeignKey, Enum, select
from sqlalchemy.orm import Mapped, mapped_column, relationship
from typing import List, Optional
import enum
from datetime import datetime
from flask_jwt_extended import jwt_required, get_jwt_identity

db = SQLAlchemy()


class Type_Stat(enum.Enum):
    BODY = 1
    MIND = 2
    PRODUCTIVITY = 3
    CREATIVITY = 4
    SOCIAL = 5


class User(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(
        String(120), unique=True, nullable=False)
    password: Mapped[str] = mapped_column(nullable=False)
    name: Mapped[str] = mapped_column(String(280), nullable=False, unique=True)
    age: Mapped[int] = mapped_column(nullable=True)
    country_city: Mapped[str] = mapped_column(String(280), nullable=True)
    level: Mapped[int] = mapped_column(default=0)
    is_active: Mapped[bool] = mapped_column(Boolean(), nullable=True)
    embers: Mapped[int] = mapped_column(default=0)
    streak: Mapped[int] = mapped_column(default=0)
    last_day: Mapped[datetime] = mapped_column(nullable=True)

    # ---------------------------- stats
    body: Mapped[int] = mapped_column(default=0)
    mind: Mapped[int] = mapped_column(default=0)
    productivity: Mapped[int] = mapped_column(default=0)
    creativity: Mapped[int] = mapped_column(default=0)
    social: Mapped[int] = mapped_column(default=0)

    # ---------------------------- relationships

    def serialize(self):
        return {
            "id": self.id,
            "email": self.email,
            "name": self.name,
            "age": self.age,
            "embers": self.embers,
            "streak": self.streak,
            "last_day": self.last_day,
            "country_city": self.country_city,
            "level": self.level,
            "body": self.body,
            "mind": self.mind,
            "productivity": self.productivity,
            "creativity": self.creativity,
            "social": self.social
        }
