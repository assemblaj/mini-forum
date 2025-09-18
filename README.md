# mini-forum 

> Small forum prototype: posts, comments, list/detail views. Express + SQLite backend; React front-end calling `/api` routes.

## Stack

* **Backend:** Node/TypeScript, Express, better-sqlite3
* **Frontend:** React (Vite), TypeScript, Axios
* **DB:** SQLite (posts, comments)

## Features

* Create posts & comments; list posts with comment counts; fetch post detail with comment thread
* Clean TypeScript types shared across layers

## Project layout

```
mini-forum/
  backend/
    scripts/create_database.ts
    src/index.ts
    src/routes/posts.ts
  frontend/
    src/api.ts
    src/...
  shared/
    forum_types.ts
```

## Backend

**Install & run**

```bash
cd backend
npm i
# Create DB
npx ts-node scripts/create_database.ts
# Start API
npm run build
npm start     # defaults to PORT=5000
```

**Database**

* `posts(id, title, author, content, created_at)`
* `comments(id, author, content, created_at, post_id REFERENCES posts)`
  Creation script: `scripts/create_database.ts`.&#x20;

**Server**

* Mounts routes at `/api`. `GET /api/posts`, `GET /api/posts/:id`, `POST /api/new`, `POST /api/posts/:id/comments` (see router).&#x20;

## Frontend

**Install & run**

```bash
cd frontend
npm i
npm run dev
```

* API layer with Axios and typed actions for list/detail/create flows.&#x20;
* Shared TS interfaces for posts/comments (in `shared/`).&#x20;

## Development notes

* Strict TS config on both sides; error-first dispatch patterns in API calls.&#x20;

