from datetime import datetime
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.database import Base, engine, get_db
from app.models import Measurement
from app.schemas import MeasurementCreate, MeasurementOut, MeasurementUpdate

# Создаём таблицы при старте (для учебного проекта удобно)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Дневник артериального давления и пульса",
    description="API для ведения дневника измерений АД и пульса",
    version="1.0.0",
)

# Разрешаем запросы с фронтенда (важно для разработки)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # в реальном проекте лучше указать конкретные домены
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Дневник артериального давления и пульса — API работает!"}


@app.get("/measurements", response_model=list[MeasurementOut])
def list_measurements(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: Session = Depends(get_db),
):
    """Получить список всех измерений (с пагинацией)."""
    measurements = (
        db.query(Measurement)
        .order_by(desc(Measurement.measured_at))
        .offset(skip)
        .limit(limit)
        .all()
    )
    return measurements


@app.get("/measurements/{measurement_id}", response_model=MeasurementOut)
def get_measurement(measurement_id: int, db: Session = Depends(get_db)):
    """Получить одно измерение по ID."""
    measurement = db.get(Measurement, measurement_id)
    if measurement is None:
        raise HTTPException(status_code=404, detail="Измерение не найдено")
    return measurement


@app.post("/measurements", response_model=MeasurementOut, status_code=201)
def create_measurement(payload: MeasurementCreate, db: Session = Depends(get_db)):
    """Добавить новое измерение."""
    data = payload.model_dump()
    if data.get("measured_at") is None:
        data["measured_at"] = datetime.now().astimezone()

    measurement = Measurement(**data)
    db.add(measurement)
    db.commit()
    db.refresh(measurement)
    return measurement


@app.patch("/measurements/{measurement_id}", response_model=MeasurementOut)
def update_measurement(
    measurement_id: int,
    patch: MeasurementUpdate,
    db: Session = Depends(get_db),
):
    """Обновить существующее измерение (частично)."""
    measurement = db.get(Measurement, measurement_id)
    if measurement is None:
        raise HTTPException(status_code=404, detail="Измерение не найдено")

    updates = patch.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(measurement, field, value)

    # Дополнительная проверка после обновления
    if measurement.systolic <= measurement.diastolic:
        raise HTTPException(
            status_code=400,
            detail="Систолическое давление должно быть больше диастолического",
        )

    db.commit()
    db.refresh(measurement)
    return measurement


@app.delete("/measurements/{measurement_id}", status_code=204)
def delete_measurement(measurement_id: int, db: Session = Depends(get_db)):
    """Удалить измерение."""
    measurement = db.get(Measurement, measurement_id)
    if measurement is None:
        raise HTTPException(status_code=404, detail="Измерение не найдено")

    db.delete(measurement)
    db.commit()
    return None


@app.get("/stats/summary")
def get_summary(db: Session = Depends(get_db)):
    """Простая статистика: количество записей, средние значения."""
    measurements = db.query(Measurement).all()
    if not measurements:
        return {
            "count": 0,
            "avg_systolic": None,
            "avg_diastolic": None,
            "avg_pulse": None,
        }

    count = len(measurements)
    avg_systolic = round(sum(m.systolic for m in measurements) / count, 1)
    avg_diastolic = round(sum(m.diastolic for m in measurements) / count, 1)
    avg_pulse = round(sum(m.pulse for m in measurements) / count, 1)

    return {
        "count": count,
        "avg_systolic": avg_systolic,
        "avg_diastolic": avg_diastolic,
        "avg_pulse": avg_pulse,
    }
