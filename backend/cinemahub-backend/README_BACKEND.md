# CinemaHub Backend

Backend-часть для дипломного проекта **AnimeFinder / CinemaHub**.

СУБД: **SQLite**. Она не требует отдельного сервера и подходит для MVP.

## ER-диаграмма

```mermaid
erDiagram
    USERS ||--o{ USER_LIST_ITEMS : has
    USERS ||--o{ USER_RATINGS : writes

    CONTENT_TYPES ||--o{ TITLES : classifies
    CONTENT_STATUSES ||--o{ TITLES : defines

    TITLES ||--o{ USER_LIST_ITEMS : added_to
    TITLES ||--o{ USER_RATINGS : rated_by

    TITLES ||--o{ CONTENT_GENRES : has
    GENRES ||--o{ CONTENT_GENRES : contains

    TITLES ||--o{ CONTENT_CAST : has
    CAST_MEMBERS ||--o{ CONTENT_CAST : participates

    USERS {
      integer id PK
      text username UK
      text email UK
      text password_hash
      text created_at
    }

    TITLES {
      integer id PK
      text title
      text original_title
      integer type_id FK
      integer year
      real rating
      integer status_id FK
      text poster_url
      text backdrop_url
      text description
      text trailer_url
      text source
      text source_external_id
      text created_at
    }

    CONTENT_TYPES {
      integer id PK
      text name UK
    }

    CONTENT_STATUSES {
      integer id PK
      text name UK
    }

    GENRES {
      integer id PK
      text name UK
    }

    CONTENT_GENRES {
      integer title_id PK, FK
      integer genre_id PK, FK
    }

    CAST_MEMBERS {
      integer id PK
      text name UK
    }

    CONTENT_CAST {
      integer title_id PK, FK
      integer cast_member_id PK, FK
      text role_name
    }

    USER_LIST_ITEMS {
      integer id PK
      integer user_id FK
      integer title_id FK
      text list_status
      text added_at
    }

    USER_RATINGS {
      integer id PK
      integer user_id FK
      integer title_id FK
      integer score
      text comment
      text created_at
      text updated_at
    }
```

## Таблицы и назначение

| Таблица | Назначение |
|---|---|
| `users` | Пользователи |
| `titles` | Аниме, фильмы, сериалы и дорамы |
| `content_types` | Типы контента |
| `content_statuses` | Статусы контента |
| `genres` | Жанры |
| `content_genres` | Связь тайтлов и жанров M:N |
| `cast_members` | Актёры / озвучка |
| `content_cast` | Связь тайтлов и актёров M:N |
| `user_list_items` | Списки пользователя |
| `user_ratings` | Оценки и комментарии |

## Ключи и связи

- `titles.type_id` → `content_types.id`
- `titles.status_id` → `content_statuses.id`
- `content_genres.title_id` → `titles.id`
- `content_genres.genre_id` → `genres.id`
- `content_cast.title_id` → `titles.id`
- `content_cast.cast_member_id` → `cast_members.id`
- `user_list_items.user_id` → `users.id`
- `user_list_items.title_id` → `titles.id`
- `user_ratings.user_id` → `users.id`
- `user_ratings.title_id` → `titles.id`

## SQL-файлы

- `db/schema.sql` — создание базы данных.
- `db/seed.sql` — заполнение начальными данными.
- `db/queries.sql` — 5 обязательных запросов: SELECT, INSERT, UPDATE, DELETE, SELECT с JOIN.

## Запуск

```bash
npm install
npm run db:init
npm run dev
```

Backend будет доступен:

```txt
http://127.0.0.1:4000
```

Проверка:

```txt
http://127.0.0.1:4000/api/health
```

## API

- `GET /api/titles`
- `GET /api/titles/:id`
- `POST /api/titles`
- `PATCH /api/titles/:id/rating`
- `DELETE /api/user-list/:id`
- `GET /api/users/:userId/list`

## Рекомендуемое расположение в основном репозитории

```txt
CinemaHubGang/
├── backend/
│   ├── db/
│   ├── src/
│   ├── package.json
│   └── README_BACKEND.md
├── src/
├── index.html
└── README.md
```
