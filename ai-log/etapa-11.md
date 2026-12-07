# Stage 11: AI log
## Tools
- Claude (Stage 11 implementation help: password hashing with bcrypt, JWT, the `requireAuth` middleware, the ownership rule, the auth context and private routes in React, the login / register pages, a test script for data separation)

## Key requests
### 1. Secret, dependencies and demo users
- Asked: help implementing Stage 11 according to the guide and its checklist, adapted to my project (resource `/amenintari`).
- Got: `bcryptjs` and `jsonwebtoken` in `backend/package.json`, `JWT_SECRET` and `JWT_EXPIRES_IN` in `backend/.env.example`, a random 96-character secret in my local `backend/.env` (not on Git) and the start check in `server.js` (no secret or fewer than 32 characters: the server stops). In `database/schema.sql` the Stage 10 demo user is replaced by Ana and Bogdan, both with the bcrypt hash of `parola123`.
- Changed or rejected: the demo emails are `ana@cybersecurity.local` and `bogdan@cybersecurity.local`, like my old `demo@cybersecurity.local`. I kept the same five threats and split them: Ana gets 1–3, Bogdan 4–5, so Bogdan opening `/amenintari/1` shows the 404 case. The start error also says where to put the secret.

### 2. Auth routes and the middleware
- Asked: register, login and "who am I", and how the server knows who sends a request.
- Got: `routes/auth.js` (`/auth/register`, `/auth/login`, `/auth/me`), `middleware/auth.js` with `requireAuth`, and `app.use("/amenintari", requireAuth, amenintariRouter)` in `app.js`. `userPublic` removes the hash from every answer; a duplicate email is 409; login gives the same 401 message for a wrong password and an unknown email.
- Changed or rejected: I added two limits that match my table: the name has at most 100 characters (`VARCHAR(100)`) and the email at most 255. I also reject passwords longer than 72 bytes, because bcrypt silently ignores everything after that. `/departamente` stays public, like `/categorii` in the guide: it is a shared list, not user data.

### 3. Ownership of the data
- Asked: make every threat belong to the user who created it.
- Got: `DEMO_USER_ID` replaced by `req.user.id` in all seven places in `routes/amenintari.js` (list, `loadAmenintare`, insert and the read after it, update and the read after it, delete), with a comment that explains the rule.
- Changed or rejected: nothing; the queries already had `AND user_id = ?` from Stage 10. I checked that no route reads `user_id` from `req.body` or `req.query`: a `user_id` sent by the client is dropped by `valideazaAmenintare`.

### 4. Frontend
- Asked: login, register, logout and private pages.
- Got: the token in `api.js` (saved in `localStorage`, sent automatically, logout on a 401 from a protected route), `AuthContext` with `/auth/me` on start, `ProtectedRoute` that remembers the requested page, `LoginPage` and `RegisterPage`, and the header with the user's name and **Ieșire**.
- Changed or rejected: I kept my design instead of the guide's styles: the forms use the same fields as `ThreatForm` (dark / light theme variables, red focus ring) and the panel header with an icon; the user's name and **Ieșire** sit inside the pill navigation, with a small green dot. I kept `err.status` in `api.js`, because my detail page tells a 404 apart from other errors. The token key is `cybersecurity_token`. The register form also has `data-testid` attributes, and the "Despre" page now mentions the accounts.

### 5. Testing
- Asked: how to check every requirement before committing.
- Got: the curl commands from the guide adapted to `/amenintari` (in the README), and a Node script that does what the automatic check does: creates two new users, checks 401 for a wrong login with the same message, 401 without a token and with a fake one, creates a threat as the first user (also sending `user_id: 999`, which is ignored), and checks that the second user does not see it and gets 404 on GET, PATCH and DELETE. In the browser: open `/amenintari/1` without an account (redirect to `/login`), wrong password, login as Ana (back on `/amenintari/1`), refresh (still logged in), **Ieșire**, login as Bogdan (only two threats, `/amenintari/1` says it does not exist), register with Ana's email (409 shown in the form). ESLint passes.

## What I learned / what did not work
- A password is never decrypted: `bcrypt.compare` hashes the typed password with the salt stored inside the hash and compares the results. Ana and Bogdan have the same password, but a new account with the same password gets a different hash because of the salt.
- The JWT payload is only encoded, not encrypted: `base64 -d` on the middle part shows `sub`, `email`, `iat` and `exp`. The signature only stops it from being changed, so nothing secret goes in it.
- The user id must come only from the token. A `user_id` in the body, the URL or the query can be changed by anyone with curl.
- 404 instead of 403 for someone else's threat: the answer is the same as for an id that does not exist, so ids cannot be probed.
- `schema.sql` changed, so the volume has to be recreated (`docker compose down -v`), otherwise the demo users still have the Stage 10 placeholder instead of a hash and the demo login fails.
- Keeping the token in `localStorage` is simple but readable by any script in the page; an `httpOnly` cookie is safer.
