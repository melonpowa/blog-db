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
<img width="318" height="289" alt="image" src="https://github.com/user-attachments/assets/f250d207-6651-4d1c-ae3b-11d7daba03e1" />
 — все CRUD-запросы
- <img width="934" height="145" alt="image" src="https://github.com/user-attachments/assets/0117b9a3-0f74-4e7e-ba11-79525dd926a6" />
 — таблицы с данными
- <img width="1327" height="631" alt="image" src="https://github.com/user-attachments/assets/ec2ebe43-23a3-4da9-82d2-19956a19cfb1" />
 <img width="1326" height="628" alt="image" src="https://github.com/user-attachments/assets/3d2c493c-81e2-49b6-b7ac-c7c809723903" />
— страницы
