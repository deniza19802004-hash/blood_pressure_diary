from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, field_validator


class MeasurementCreate(BaseModel):
    """Данные, которые приходят при создании новой записи."""
    systolic: int = Field(..., ge=50, le=300, description="Систолическое давление (верхнее)")
    diastolic: int = Field(..., ge=30, le=200, description="Диастолическое давление (нижнее)")
    pulse: int = Field(..., ge=30, le=250, description="Пульс")
    measured_at: Optional[datetime] = Field(
        default=None,
        description="Дата и время измерения. Если не указано — берётся текущее время"
    )
    note: Optional[str] = Field(default=None, max_length=500, description="Заметка")

    @field_validator("systolic", "diastolic")
    @classmethod
    def check_pressure(cls, v, info):
        return v

    def model_post_init(self, __context):
        if self.systolic <= self.diastolic:
            raise ValueError("Систолическое давление должно быть больше диастолического")


class MeasurementUpdate(BaseModel):
    """Данные для частичного обновления записи (все поля необязательные)."""
    systolic: Optional[int] = Field(default=None, ge=50, le=300)
    diastolic: Optional[int] = Field(default=None, ge=30, le=200)
    pulse: Optional[int] = Field(default=None, ge=30, le=250)
    measured_at: Optional[datetime] = None
    note: Optional[str] = Field(default=None, max_length=500)


class MeasurementOut(BaseModel):
    """То, что возвращаем клиенту."""
    id: int
    systolic: int
    diastolic: int
    pulse: int
    measured_at: datetime
    note: Optional[str]
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
