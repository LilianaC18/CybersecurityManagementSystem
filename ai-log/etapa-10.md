# Stage 10: AI log
## Tools
- Claude (Stage 10 implementation help: MariaDB in Docker Compose, the schema, connecting the backend with a pool, parameterized queries and the JOIN, the reusable form, editing and deleting on the detail page, testing)

## Key requests
### 1. MariaDB in Docker and the schema
- Asked: help implementing Stage 10 according to the guide and its checklist, adapted to my project: move the threats from the server's memory into MariaDB, with the second table and the users table.
- Got: `docker-compose.yml` (image `mariadb:11.4`, the `db_data` volume, `database/schema.sql` mounted in `docker-entrypoint-initdb.d`, healthcheck), the root `.env.example` and a root `.gitignore` with `.env`, `node_modules` and `dist`. `database/schema.sql` starts with `SET NAMES utf8mb4` and creates `users`, `departamente` and `amenintari`, with `ON DELETE CASCADE` for the user and `ON DELETE SET NULL` for the department, then inserts the starting data.
- Changed or rejected: the second table is `departamente` (Security Operations Center, Incident Response, Network Security), because my README data model already had "department" as the relation, and a security team assigns incidents to a department rather than to a "category". The entity table is `amenintari` with my columns: `remediat` BOOLEAN, `severitate` ENUM('Critical', 'High', 'Medium', 'Low') with exactly the values from `validation.js` and `constants.js`, and `sursa` VARCHAR(50) NOT NULL DEFAULT '', which the TaskFlow example does not have. The starting data are the same five threats as in Stage 9, the last one without a department, so the LEFT JOIN has a NULL to keep. The project had no `.gitignore` in the root (only in `backend/` and `frontend/`), and `frontend/.gitignore` did not ignore `.env`, so the root file covers `.env` in every folder.

### 2. Connecting the backend
- Asked: how the server reaches the database and where the passwords stay.
- Got: `src/db.js` with a `mysql2` pool, `import "dotenv/config"` as the first line of `server.js` and a `SELECT 1` before `app.listen`, so with the container stopped the server stops with "Nu mă pot conecta la baza de date" instead of starting without data. `backend/.env.example` has the same `DB_*` values as the root one.
- Changed or rejected: I added `timezone: "Z"` to the pool. The container works in UTC and without this option `mysql2` reads `created_at` as Romanian local time, so the detection time on the detail page would be off by 2 hours. The start error message also says what to run (`docker compose up -d`, check `backend/.env`).

### 3. Routes on the database
- Asked: rewrite the five routes with SQL, without building SQL from the client's values.
- Got: `SELECT_AMENINTARE` with `LEFT JOIN departamente`, reused for the list, the detail and the answer after `POST` / `PATCH`; `mapAmenintare` turns `remediat` from 0 / 1 into `true` / `false`; every query has `?` and `AND user_id = ?` with the demo user; in `PATCH` the column names come from the keys accepted by `valideazaAmenintare`, the values stay parameters. `routes/departamente.js` for `GET /departamente`, and in `validation.js` the check for `departament_id` (positive integer or null).
- Changed or rejected: the foreign key error is translated into 400 "Departamentul nu există" in the error handler, next to my existing 400 for broken JSON; I also added 503 "Baza de date nu răspunde" for the case where the container stops while the server is running.

### 4. Frontend: the reusable form and the detail page
- Asked: edit from the detail page using the same form as for adding.
- Got: `ThreatForm` with `initial`, `onSubmit` (instead of `onAdd`), `submitLabel`, `resetDupaSalvare` and `arataStatus`, a select for the department (`""` becomes `null`, the rest `Number(...)`) and the "Remediată" checkbox only when editing. `AmenintariPage` loads threats and departments with `Promise.all` and puts a new threat first. `AmenintareDetaliuPage` has two modes (view / form), `detail-edit` and `detail-delete`, with `window.confirm` and `navigate("/")` after deleting.
- Changed or rejected: I kept my design and the fields from Stages 7–8 (severity with CVSS, source, incident code), and the error message prefix "Nu s-a putut salva:". The department is a pill next to the severity badge. Since the database now gives `created_at`, the detail page shows "Detectat la" and the real remediation deadline (`created_at` + 24 hours / 7 / 30 / 90 days, from a new `ore` field in `SEVERITATI`), in red with "depășit" if the threat is still active after it. The checkbox needed an extra CSS rule, because my `.form input` rule (padding, border) was made for text fields. The detail page keeps telling a 404 apart from other errors, and a delete error is shown on the page without hiding the threat.

### 5. Testing
- Asked: check every requirement before committing, including the SQL injection checks from the guide.
- Got: requests for `GET /departamente`, a missing department (400), a title with quotes, `;` and `DROP TABLE` (201, saved and read back intact), `GET /amenintari/1 OR 1=1` (400), a `PATCH` with unknown keys such as `user_id` or `titlu = 1; --` (400 "Nimic de actualizat", nothing changed), and a browser test of every flow: add with a department, toggle, delete from the list, edit with "Renunță", edit and save with the checkbox, refresh, delete from the detail page with confirm, plus the light and dark themes. ESLint passes.

## What I learned / what did not work
- With `?` the value never becomes part of the command: the title `x'); DROP TABLE amenintari; --` is stored as text and the table stays.
- `schema.sql` runs only when the volume is empty; after changing it, `docker compose down -v` and `docker compose up -d`. This is also the fastest way back to the sample data.
- There are two `.env` files: the root one is read by Docker when the database is created, `backend/.env` by the server; `DB_USER`, `DB_PASSWORD`, `DB_NAME` and `DB_PORT` must be identical. If the password changes after the first start, the volume has to be recreated.
- BOOLEAN is a number in MariaDB, so without `Boolean(row.remediat)` the checkbox and the line-through would get 0 / 1.
- After `INSERT` the row is read again with the JOIN query, otherwise the answer would not have the department name or `created_at`.
- An insert rejected by the foreign key still uses up an AUTO_INCREMENT id, so ids can skip a number.
