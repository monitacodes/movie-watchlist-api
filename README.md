# Movie Watchlist API

**Live demo:** https://monitacodes.github.io/movie-watchlist-api/

A minimal **Express REST API** for a movie watchlist. You can list, search, add,
update, and delete movies. Each movie tracks whether you've **watched** it and
its **rating** (0–10).

Data is kept **in memory** — there is no database — so the list resets to its
seed movies every time the server restarts. That keeps the project small and
lets you focus on how a REST API is structured.

> Generated from the FSD11 **Task Manager** project's `clone-spec.yaml` via
> `/clone-app-from-spec`. It reuses the same stack (Node + Express 5), the same
> layered folders (routes → controllers → middlewares → data), the same
> in-memory singleton store, and the same `{ status, data | message }` response
> shape — only the domain changed from tasks to movies.

## Install & run

```bash
npm install
npm start        # or: node index.js
```

The server starts on **http://localhost:3000**. Visit `/` for a health check.

## Data model

A movie looks like this:

```js
{ id: 1, title: "The Matrix", watched: true, rating: 9 }
```

| Field      | Type    | Meaning                          |
|------------|---------|----------------------------------|
| `id`       | number  | unique identifier (auto-assigned)|
| `title`    | string  | the movie's name                 |
| `watched`  | boolean | have you watched it yet          |
| `rating`   | number  | your score, 0–10 (0 = unrated)   |

Every response uses a consistent envelope:
`{ "status": "SUCCESS" | "FAILED", ... }` plus a `data` payload or a `message`.

## Endpoints & walkthrough

### `GET /movies` — list, search, and filter
Returns all movies. Two optional query filters:

- `?search=<text>` — keep movies whose title contains `<text>` (case-sensitive).
- `?watched=true` — only watched movies (`?watched=false` for unwatched).

```bash
curl "http://localhost:3000/movies"
curl "http://localhost:3000/movies?search=Matrix"
curl "http://localhost:3000/movies?watched=false"
```

### `GET /movies/:id` — one movie
Returns the movie with that id, or `404` with `"Movie not found"`.

```bash
curl "http://localhost:3000/movies/1"
```

### `POST /movies` — add a movie
Send `title` (required), plus optional `watched` and `rating`. Returns `201`.
The body first passes `validateMovieBody`.

```bash
curl -X POST "http://localhost:3000/movies" \
  -d "title=Blade Runner 2049" -d "watched=true" -d "rating=9"
```

### `PATCH /movies/:id` — update a movie
Update any subset of `title`, `watched`, `rating`. Unlike the donor Task
Manager, the title is **not** required on update, so you can just mark a movie
watched:

```bash
curl -X PATCH "http://localhost:3000/movies/3" -d "watched=true" -d "rating=8"
```

### `DELETE /movies/:id` — remove a movie
Deletes by id, or `404` if it doesn't exist.

```bash
curl -X DELETE "http://localhost:3000/movies/5"
```

## Project structure

```
index.js                          app entry: middleware + routes, listens on :3000
routes/movie.routes.js            maps URLs to controller functions
controllers/movie.controller.js   request handling / business logic
data/movies.js                    in-memory movie store + id counter
middlewares/
  logger.middleware.js            logs "METHOD URL STATUS" after each response
  validator.middleware.js         validates title (on create) and rating range
```

## How it differs from the Task Manager donor

Kept the same: stack, folder layout, in-memory singleton, response envelope,
logger middleware, loose-equality id matching, 404 guards.

Adapted for movies (each noted in a code comment):
- New `watched` boolean and numeric `rating` (0–10) fields, plus rating validation.
- `?watched=` filter added alongside `?search=`.
- Title required only on **create**, not on every update.
- No 5-character title minimum (movie titles can be short).
- Accepts JSON bodies in addition to urlencoded form bodies.
```
