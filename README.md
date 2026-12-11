# Blog API — посты, комментарии, теги

Учебный проект по дисциплине «Backend и веб-разработка».
REST API на Express + Sequelize + PostgreSQL с JWT-аутентификацией и SPA-фронтендом.

## Стек
- Node.js 20 LTS, Express 4.x
- PostgreSQL 15, Sequelize 6.x, pg, pg-hstore
- bcryptjs, jsonwebtoken, dotenv, cors
- HTML/CSS/Vanilla JS (без сборки)
- Postman, Git

## Структура
```
blog/
├── db.js                 подключение Sequelize
├── index.js              точка входа
├── models/               User, Post, Comment, Tag + ассоциации
├── middleware/auth.js    проверка JWT
├── routes/               auth, posts, comments, tags
└── public/               5 HTML-страниц + api.js + style.css
```

## Запуск
1. `npm install`
2. Создать в pgAdmin БД `blog_db`.
3. Скопировать `.env.example` в `.env`, указать `DB_PASSWORD`, `JWT_SECRET`.
4. `npm run dev`
5. Открыть http://localhost:3000/index.html

При первом запуске Sequelize создаст 5 таблиц и админа `admin@blog.local / admin123`.

## API
| Метод | Путь | Требует JWT | Описание |
|---|---|---|---|
| POST | /api/auth/register | – | Регистрация |
| POST | /api/auth/login | – | Вход (JWT) |
| GET | /api/posts | – | Список постов |
| GET | /api/posts/:id | – | Пост + комментарии |
| POST | /api/posts | ✅ | Создать пост |
| PUT | /api/posts/:id | ✅ | Обновить (свой/админ) |
| DELETE | /api/posts/:id | ✅ | Удалить (свой/админ) |
| POST | /api/posts/:id/comments | ✅ | Комментарий |
| DELETE | /api/comments/:id | ✅ | Удалить (свой/админ) |
| GET | /api/tags | – | Все теги |
| DELETE | /api/tags/:id | ✅ admin | Удалить тег |

## Postman
Импортировать `blog.postman_collection.json` (в репозитории). Сначала Login — токен сохранится в переменную.

## Скриншоты
- `screenshots/postman/*.png` — все CRUD-запросы
- `screenshots/pgadmin/*.png` — таблицы с данными
- `screenshots/frontend/*.png` — страницы
