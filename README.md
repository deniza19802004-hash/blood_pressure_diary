# Дневник артериального давления и пульса

 Стек: React + TypeScript + Vite (фронтенд) + FastAPI + SQLAlchemy + PostgreSQL (бэкенд).

---

##  Что умеет приложение

* Добавлять измерения (систолическое / диастолическое давление + пульс + заметка)

* Смотреть историю измерений

* Видеть простую статистику (количество записей и средние значения)

* Удалять записи

---

## Структура проекта

blood-pressure-diary/

├── backend/

├── frontend/

├── docker-compose.yml

└── README.md

---

## Быстрый старт 

### 1. Подготовка

файл с настройками базы:

cp .env.example .env

### 2. Запуск в режиме разработки

docker compose --profile dev up --build

После запуска приложение будет доступно по адресам:

* Фронтенд: http://localhost:5173

*  Бэкенд (API): http://localhost:8000


### 3. Остановка

docker compose --profile dev down

---

##  Как работает

1. Пользователь открывает страницу в браузере (React).

2. React через fetch обращается к FastAPI.

3. FastAPI ходит в PostgreSQL через SQLAlchemy.

4. Данные возвращаются на фронтенд и отображаются.

---

## Полезные команды

Пересобрать только бэкенд:

docker compose up --build api

Посмотреть логи:

docker compose logs -f api

docker compose logs -f frontend-dev

Зайти внутрь контейнера бэкенда:

docker compose exec api bash

---

## Технологии

| Часть | Стек |

| :--- | :--- |

| Frontend | React 19, TypeScript, Vite, TanStack Query |

| Backend | FastAPI, SQLAlchemy 2, Pydantic |

| Database | PostgreSQL 16 |

| Infra | Docker, docker-compose |

---

## Асанбекова Дэниза Темирбековна
640-01
