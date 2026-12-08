from datetime import datetime
from sqlalchemy import String, Integer, DateTime, Text, CheckConstraint, func
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class Measurement(Base):
    """
    Модель одной записи измерения артериального давления и пульса.
    """
    __tablename__ = "measurements"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    # Систолическое давление (верхнее), например 120
    systolic: Mapped[int] = mapped_column(Integer, nullable=False)

    # Диастолическое давление (нижнее), например 80
    diastolic: Mapped[int] = mapped_column(Integer, nullable=False)

    # Пульс (ударов в минуту)
    pulse: Mapped[int] = mapped_column(Integer, nullable=False)

    # Дата и время измерения
    measured_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )

    # Необязательная заметка (например: "после прогулки", "плохо себя чувствовал")
    note: Mapped[str | None] = mapped_column(Text, nullable=True)

    # Когда запись была создана в системе
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    # Когда запись последний раз обновляли
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    # Ограничения на уровне базы данных (дополнительная защита)
    __table_args__ = (
        CheckConstraint("systolic BETWEEN 50 AND 300", name="check_systolic_range"),
        CheckConstraint("diastolic BETWEEN 30 AND 200", name="check_diastolic_range"),
        CheckConstraint("pulse BETWEEN 30 AND 250", name="check_pulse_range"),
        CheckConstraint("systolic > diastolic", name="check_systolic_gt_diastolic"),
    )
