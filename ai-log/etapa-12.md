# Stage 12: AI log
## Tools
- Claude (Stage 12 implementation help: the two Dockerfiles, nginx for React Router, the three-service `docker-compose.yml`, `.env.example`, and a test of the whole stack from a clean copy of the repository)

## Key requests
### 1. Backend ready for a container
- Asked: help implementing Stage 12 according to the guide and its checklist, adapted to my project (database `cybersecurity`, resource `/amenintari`).
- Got: `server.js` with `asteaptaDb()` (10 tries, 3 seconds apart) instead of stopping at the first error; `backend/Dockerfile` (`node:22-alpine`, `npm ci --omit=dev`, dependencies before the code for the layer cache, `USER node`) and `backend/.dockerignore`.
- Changed or rejected: I kept the two error messages that say where to look (the secret: `backend/.env` locally, `.env` in Docker; the database: `docker compose ps` and the `DB_*` values).

### 2. Frontend image and nginx
- Asked: a production image for React, without Node in the final image.
- Got: a two-step `frontend/Dockerfile` (build with Node, then only `dist/` in `nginx:1.27-alpine`), `VITE_API_URL` as a build argument, `frontend/nginx.conf` with `try_files $uri $uri/ /index.html` and a one-year cache for `/assets/`, and `frontend/.dockerignore`.
- Changed or rejected: nothing in the files; my detail route is `/amenintari/:id`, not `/tasks/:id`, but `try_files` covers every path, so the config stays the same as in the guide.

### 3. docker-compose.yml and .env
- Asked: the three services together, with secrets that must be set.
- Got: `backend` and `frontend` added next to `db`, `DB_HOST: db`, `CORS_ORIGIN: http://localhost:8080`, `VITE_API_URL: http://localhost:3001`, `depends_on` with `condition: service_healthy`, `${JWT_SECRET:?...}`; `.env.example` with `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_PORT` and `BACKEND_PORT`.
- Changed or rejected: I kept my names (`cybersecurity-db`, `-backend`, `-frontend`, database and user `cybersecurity`). The database port is no longer published, as in the guide, but I left the `ports` section as a comment, because the backend started with `npm run dev` needs it. My local `.env` got the same JWT secret as `backend/.env`; `DB_PORT` is gone from `.env.example` since compose no longer uses it.

### 4. Testing
- Asked: how to check every requirement before committing.
- Got: a copy of exactly the files Git would publish (`git ls-files -co --exclude-standard`, so no `node_modules`, `dist` or `.env`), then `cp .env.example .env` and `docker compose config --services` (three services; without `JWT_SECRET` compose stops with "seteaza JWT_SECRET in .env"). `npm ci` passed on both lock files and `npm run build` wrote `http://localhost:3001` into the JS. The backend was started before MariaDB and retried until the database came up. With nginx on 8080 using my `nginx.conf`: `/amenintari/1` answers 200 with `index.html`; the CORS preflight from `http://localhost:8080` is allowed; in a headless browser, login as Ana from 8080 goes back to `/amenintari/1`, and a refresh still shows the detail page. A threat added before restarting the database and the API was still there afterwards.
- Changed or rejected: the full `docker compose up --build` must also be run on my computer, because the test environment could not download images from Docker Hub.

## What I learned / what did not work
- Inside the compose network a service name is an address (`db`), but the browser only knows my computer: `http://backend:3001` gives `ERR_NAME_NOT_RESOLVED`.
- `VITE_*` variables are replaced with text at `npm run build`, so changing them when the container starts does nothing; they are build arguments.
- Without `try_files`, refreshing `/amenintari/1` gives the nginx 404 page; the Vite dev server did this automatically.
- `depends_on` alone only waits for the container to start, not for MariaDB to be ready; the healthcheck plus the retries in `server.js` cover both.
- `.env.example` is public, so its values are only test values; the real `.env` stays off Git.
