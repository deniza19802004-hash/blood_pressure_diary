## Дневник артериального давления и пульса

**Стек:** React + TypeScript + Vite (фронтенд) + FastAPI + SQLAlchemy + PostgreSQL (бэкенд).


---

## Что умеет приложение

* Добавлять измерения (систолическое / диастолическое давление + пульс + заметка)

* Смотреть историю измерений

* Видеть простую статистику (количество записей и средние значения)

* Удалять записи

---

## Структура проекта

```text

blood-pressure-diary/

├── backend/ # FastAPI

│ ├── app/

│ │ ├── main.py # эндпоинты

│ │ ├── models.py # модель Measurement

│ │ ├── schemas.py # Pydantic-схемы

│ │ └── database.py

│ ├── Dockerfile

│ └── requirements.txt

├── frontend/ # React + Vite

│ ├── src/

│ │ ├── api/ # запросы к API

│ │ ├── components/ # UI-компоненты

│ │ ├── pages/ # страница дневника

│ │ ├── layouts/

│ │ └── types/

│ ├── Dockerfile

│ ├── Dockerfile.dev

│ └── package.json

├── docker-compose.yml

├── .env.example

└── README.md

---

## Быстрый старт ( Docker)

### 1. Подготовка

```bash

cp .env.example .env

docker compose --profile dev up --build

После запуска приложение будет доступно по адресам:

﻿﻿Фронтенд: http://localhost:5173

﻿﻿Бэкенд (API): http://localhost:8000

---

## Как работает

1. Пользователь открывает страницу в браузере (React).

2. React через `fetch` обращается к FastAPI (`/measurements`, `/stats/summary` и т.д.).

3. FastAPI ходит в PostgreSQL через SQLAlchemy.

4. Данные возвращаются на фронтенд и отображаются.

---

## Полезные команды

```bash

# Пересобрать только бэкенд

docker compose up --build api

# Посмотреть логи

docker compose logs -f api

docker compose logs -f frontend-dev

# Зайти внутрь контейнера бэкенда

docker compose exec api bash

---

## Технологии

| Часть | Стек |

| :--- | :--- |

| **Frontend** | React 19, TypeScript, Vite, TanStack Query |

| **Backend** | FastAPI, SQLAlchemy 2, Pydantic |

| **Database** | PostgreSQL 16 |

| **Infra** | Docker, docker-compose |

---

## Асанбекова Дэниза Темирбековна, 640-01
