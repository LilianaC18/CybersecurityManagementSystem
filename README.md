# Cybersecurity Management System
A security tracking app designed for system administrators and cybersecurity analysts to monitor, prioritize, and mitigate system threats in real time. The application manages identified infrastructure vulnerabilities, enabling automated tracking of active VS remediated security incidents across network devices.

## Data model
| Field | Type | Notes |
| ----------- | ------------ | ------------------------------------ |
| threat_name | text | required, max 100 chars |
| is_resolved | boolean | toggled from the list, default false |
| severity | fixed values | Critical, High, Medium, Low |
| department | relation | Security Operations Center, Incident Response, Network Security |
| source | text | optional, where the threat was detected (e.g. Detecție EDR, Network Scan) |
| user | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. WannaCry.v2 Ransomware, active, Critical
2. SQL Injection in Auth Endpoint, done, High
3. Outdated SSL/TLS Protocol, active, Medium

## How to run (stages 1–2: static mockup)
Open `mockup/index.html` in a browser. No build step, no server.
For the React app (from stage 3), see the How to run section under Stage 3.

## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Gemini | Assistance with domain mapping (adapting the Cybersecurity Management System database project to Stage 1 & Stage 2), semantic HTML layout, CSS styling architecture, implementing immutable helper functions in plain JavaScript, fixing Vite/npm setup errors (stage 3), React components and props (stage 4), React state and the light/dark toggle (stage 5) explaining code sections that I did not fully understand. |
| Claude | Stage 5: reviewing the project, finding a Windows-only npm package that broke `npm install` on macOS/Linux, a narrow-screen layout fix, git rev-parse HEAD command which is extremely helpful, help with checking my overall project against the checklist; Stage 6: loading the list from json-server with `useEffect` (loading / error states), fixing the oversized header shield, project review; Stage 7: the controlled form with validation, saving add / toggle / delete through the API, `tw.json` and the `data-testid` attributes, end-to-end testing; Stage 8: React Router pages and the detail page, moving the styles to CSS Modules; Stage 9: the Express backend (routes, server side validation, CORS, error handling), removing json-server, testing the API with curl and the app end-to-end; Stage 10: MariaDB in Docker Compose, the schema with foreign keys, the connection pool, parameterized queries and the LEFT JOIN, the reusable form for add / edit, editing and deleting from the detail page, testing SQL injection and persistence; Stage 11: register / login with bcrypt and JWT, the `requireAuth` middleware, the ownership rule (`req.user.id` in every query), the auth context, private routes and the login / register pages, testing data separation between two users |

Details per stage: see the ai-log/ folder.

## Verification Checklist (Stage 1)
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md#L1-L19](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/4d5d0f6c81eaf0b273ac175d1d5c49371c462b41/README.md?plain=1#L1-L19) | read |
| S1-R2 | AI usage section | [README.md#L20-L24](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/4d5d0f6c81eaf0b273ac175d1d5c49371c462b41/README.md?plain=1#L20-L24) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/4d5d0f6c81eaf0b273ac175d1d5c49371c462b41/ai-log/etapa-01.md?plain=1#L1-L18) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [mockup/index.html#L13-L95](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/6611bcce8ff4da5cc42c671d67fb6b159c802c8a/mockup/index.html#L13-L95) | open the page |
| S1-R5 | finished card looks different | [mockup/style.css#L457-L466](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/7bfd07138850c87d8888af8f22976a4a2979f2d3/mockup/style.css#L457-L466) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [mockup/style.css#L482-L491](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/7bfd07138850c87d8888af8f22976a4a2979f2d3/mockup/style.css#L482-L491) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [focus: mockup/style.css#L477-L480](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/7bfd07138850c87d8888af8f22976a4a2979f2d3/mockup/style.css#L477-L480), [dark theme: mockup/style.css#L52-L89](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/7bfd07138850c87d8888af8f22976a4a2979f2d3/mockup/style.css#L52-L89) | Tab; dark mode |

## Stage 2: data logic
Plain JavaScript, no DOM. `amenintari.js` holds the array and the functions
that read and change it. Results are printed in the browser console (F12).

## Verification Checklist (Stage 2)
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [index.html#L101-L102](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d3ec0d83bece65ad83d3545e3b1a6377b1db9b90/index.html#L101-L102) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [amenintari.js#L2-L21](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d3ec0d83bece65ad83d3545e3b1a6377b1db9b90/amenintari.js#L2-L21) | read |
| S2-R3 | list, count, search, add, toggle, delete | [amenintari.js#L26-L92](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d3ec0d83bece65ad83d3545e3b1a6377b1db9b90/amenintari.js#L26-L92) | console output |
| S2-R4 | add rejects empty name and invalid tag | [amenintari.js#L53-L65](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d3ec0d83bece65ad83d3545e3b1a6377b1db9b90/amenintari.js#L53-L65) | last 2 console lines |
| S2-R5 | original array unchanged after add | [amenintari.js#L99-L106](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d3ec0d83bece65ad83d3545e3b1a6377b1db9b90/amenintari.js#L99-L106) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md#stage-2-data-logic](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/76bdad1e0420e3b49aa730799e468c84714f664d/README.md?plain=1#L38),[ai-log/etapa-02.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/76bdad1e0420e3b49aa730799e468c84714f664d/ai-log/etapa-02.md?plain=1#L1) | read |
| S2-R7 | commit “Stage 2” pushed | [commit Stage 2](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/d3ec0d83bece65ad83d3545e3b1a6377b1db9b90) | commit history |


## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2
moved into the main component; the list is still printed raw.
## How to run
```
cd frontend
npm install
npm run dev
```
Then open the address printed in the terminal (http://localhost:5173).

## Verification Checklist (Stage 3)
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | [frontend/package.json#L6-L11](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/b6dcbb196a70a7a8031d927946a52c1a349b3cb8/frontend/package.json#L6-L11) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data  | [frontend/src/App.jsx#L23-L46](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/ecfd6a3d929e71196c5124d78a9fccb1aff1b54c/frontend/src/App.jsx#L23-L46) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx#L1-L20](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/ecfd6a3d929e71196c5124d78a9fccb1aff1b54c/frontend/src/App.jsx#L1-L20) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/ecfd6a3d929e71196c5124d78a9fccb1aff1b54c/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore#L10-L11](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/ecfd6a3d929e71196c5124d78a9fccb1aff1b54c/frontend/.gitignore#L10-L11) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/ecfd6a3d929e71196c5124d78a9fccb1aff1b54c/README.md?plain=1#L54),[etapa-03.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/0a183ebf22cece44f274573a41906fa5005c638a/ai-log/etapa-03.md?plain=1) | read |
| S3-R7 | commit “Stage 3” pushed | [commit Stage 3](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/ecfd6a3d929e71196c5124d78a9fccb1aff1b54c) | commit history |

## Stage 4: components
The list is rendered from the data, through two components:
- `ThreatList` receives the whole array and renders one card per item
- `ThreatCard` receives a single item through props and displays it


### Stage 4: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/LilianaC18/CybersecurityManagementSystem/tree/43a19f2fdf2de969adede245b02324bda5738b92/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [ThreatCard.jsx#L1-L54](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/baf1c4efa94a3c8bfb461c50277f45e5705162ee/frontend/src/components/ThreatCard.jsx#L1-L54) | read |
| S4-R3 | map + key={id}, no console warnings | [ThreatList.jsx#L9-L15](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/43a19f2fdf2de969adede245b02324bda5738b92/frontend/src/components/ThreatList.jsx#L9-L15) | F12, Console |
| S4-R4 | message for empty list | [ThreatList.jsx#L5-L7](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/43a19f2fdf2de969adede245b02324bda5738b92/frontend/src/components/ThreatList.jsx#L5-L7) | set array to `[]` |
| S4-R5 | state changes the card look | [ThreatCard.jsx#L11-L13](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/43a19f2fdf2de969adede245b02324bda5738b92/frontend/src/components/ThreatCard.jsx#L11-L13) | toggle `remediat` flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/43a19f2fdf2de969adede245b02324bda5738b92/README.md?plain=1#L74),[etapa-04.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/43a19f2fdf2de969adede245b02324bda5738b92/ai-log/etapa-04.md?plain=1#L1) | read |
| S4-R7 | commit "Stage 4" pushed | [commit Stage 4](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/6350231bbdda7866d00c1e0ae7251b7176617b19) | commit history |

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page,
and the counters in the header follow automatically. A button in the
header switches between light and dark mode. Changes are lost on refresh,
which is what stage 7 fixes.


### Stage 5: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [App.jsx#L33](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L33) | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L36-L40](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L36-L40), [ThreatCard.jsx#L10-L21](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/components/ThreatCard.jsx#L10-L21) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L42-L44](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L42-L44), [ThreatCard.jsx#L44-L50](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/components/ThreatCard.jsx#L44-L50) | click Șterge |
| S5-R4 | header counter derived, not in state | [App.jsx#L52](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L52), [App.jsx#L77-L80](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L77-L80) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L36-L44](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L36-L44) | read |
| S5-R6 | light / dark toggle: state + data-theme on html | [App.jsx#L26-L34](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L26-L34), [App.jsx#L46-L63](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.jsx#L46-L63), [App.css#L49-L124](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd/frontend/src/App.css#L49-L124) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md#L96-L100](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/368d3629c625e0d7674008e2717fe4f08fb60362/README.md?plain=1#L96-L100), [ai-log/etapa-05.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/54f9cccda3a57fe2cc75de3e1e6b38c4d3a00b1a/ai-log/etapa-05.md?plain=1) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [commit Stage 5](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/cd43ff9dff3cda5c2b70d2df19d4dfb3a23292fd) | commit history |

## Stage 6: data from a mock API
The list is served by json-server from `frontend/db.json` (resource
`amenintari`). The app fetches it on load, through `src/api.js`, and shows
a loading message while waiting and an error message when the API is down.
The API address is read from `VITE_API_URL` (see `frontend/.env.example`).
Checking and deleting still change only the local state (saved in stage 7).

```
cd frontend
npm run api   # terminal 1, http://localhost:3001/amenintari
npm run dev   # terminal 2, http://localhost:5173
```

### Stage 6: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | [package.json#L11](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/frontend/package.json#L11), [db.json](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/frontend/db.json) | open localhost:3001/amenintari |
| S6-R2 | data no longer in React code | [App.jsx#L14](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/frontend/src/App.jsx#L14) | read |
| S6-R3 | loading message while waiting | [App.jsx#L100](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/frontend/src/App.jsx#L100) | --delay 4000 |
| S6-R4 | error message when API is down | [App.jsx#L101-L105](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/frontend/src/App.jsx#L101-L105) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js#L3-L11](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/frontend/src/api.js#L3-L11), [.env.example](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md#L118-L129](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/README.md?plain=1#L118-L129), [ai-log/etapa-06.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/f2b0050914b0b2ee31c9db136b9a4fce33d840d9/ai-log/etapa-06.md?plain=1) | read |
| S6-R7 | commit "Stage 6" pushed | [commit Stage 6](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/f2b0050914b0b2ee31c9db136b9a4fce33d840d9) | commit history |

## Stage 7: form and validation
Threats can be reported from the page. The form (`ThreatForm`) is controlled
and validated: the name is required (max 100 characters), the severity must be
one of Critical / High / Medium / Low and the optional source has at most
50 characters. Every change (add, toggle, delete) goes to the API first and
shows up in the list only after the server confirmed it, so it survives a
refresh. The button is disabled while saving, and the typed text is kept if
the save fails. `tw.json` (repository root) and the `data-testid` attributes
prepare the app for the automatic check.

```
cd frontend
npm run api   # terminal 1, http://localhost:3001/amenintari
npm run dev   # terminal 2, http://localhost:5173
```

### Stage 7: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [ThreatForm.jsx#L15-L20](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatForm.jsx#L15-L20), [ThreatForm.jsx#L79-L119](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatForm.jsx#L79-L119) | read |
| S7-R2 | empty title shows an error, nothing is sent | [ThreatForm.jsx#L22-L41 (valideaza)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatForm.jsx#L22-L41), [ThreatForm.jsx#L43-L50](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatForm.jsx#L43-L50) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx#L49-L55 (handleAdd)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/App.jsx#L49-L55), [api.js#L5-L27](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/api.js#L5-L27) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx#L57-L78](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/App.jsx#L57-L78), [api.js#L29-L38](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/api.js#L29-L38) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [ThreatForm.jsx#L53-L70](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatForm.jsx#L53-L70), [ThreatForm.jsx#L127-L129](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatForm.jsx#L127-L129) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/tw.json), [ThreatCard.jsx#L15-L50](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatCard.jsx#L15-L50), [ThreatList.jsx#L6](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatList.jsx#L6), [ThreatForm.jsx#L77-L127](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/components/ThreatForm.jsx#L77-L127), [App.jsx#L141-L157](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/frontend/src/App.jsx#L141-L157) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md#L143-L157](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/README.md?plain=1#L143-L157), [ai-log/etapa-07.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/914558f743ee9364ac58e566ab0a42fa77e4abab/ai-log/etapa-07.md?plain=1) | read |
| S7-R8 | commit "Stage 7" pushed | [commit Stage 7](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/914558f743ee9364ac58e566ab0a42fa77e4abab) | commit history |

## Stage 8: routing and detail page
Four pages behind React Router, all drawn inside one shared `Layout` (header
with `NavLink` navigation, theme toggle, footer, `<Outlet />`):

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | `AmenintariPage` | KPI panel, report form and the threat list |
| `/amenintari/:id` | `AmenintareDetaliuPage` | one threat, loaded with `fetchAmenintare(id)`: incident code, severity with CVSS range, status, detection source, target remediation time |
| `/despre` | `DesprePage` | what the app does and the stack |
| `*` | `NotFoundPage` | the app's 404 page |

The title of each card is a `Link` to its detail page, so moving between pages
never reloads the document. A missing id (e.g. `/amenintari/999`) shows an
error message and a way back, not an empty screen. The detail route uses the
resource name from `tw.json` (`amenintari`).

Styles moved next to their components as CSS Modules (`*.module.css`);
`index.css` (the former `App.css`) keeps only the color variables, the
light/dark themes and the shared classes (`.panel`, `.btn`, `.btn-danger`,
`.badge-*`, `.status-*`, `.error`, `.info`, `.empty`). The fixed severity
values and their labels live in `src/constants.js`.

```
cd frontend
npm install   # adds react-router-dom
npm run api   # terminal 1, http://localhost:3001/amenintari
npm run dev   # terminal 2, http://localhost:5173
```

### Stage 8: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [App.jsx#L12-L19](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/App.jsx#L12-L19), [Layout.jsx#L50-L62](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/components/Layout.jsx#L50-L62) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [ThreatCard.jsx#L25-L31](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/components/ThreatCard.jsx#L25-L31), [AmenintareDetaliuPage.jsx#L9-L35](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/pages/AmenintareDetaliuPage.jsx#L9-L35), [api.js#L25-L27](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/api.js#L25-L27) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [AmenintareDetaliuPage.jsx#L15-L58](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/pages/AmenintareDetaliuPage.jsx#L15-L58), [api.js#L11-L15](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/api.js#L11-L15) | refresh /amenintari/1, open /amenintari/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx#L17 (path="*")](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/App.jsx#L17), [NotFoundPage.jsx](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [src/components](https://github.com/LilianaC18/CybersecurityManagementSystem/tree/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/components), [src/pages](https://github.com/LilianaC18/CybersecurityManagementSystem/tree/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/pages), [index.css](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /amenintari/:id | [Layout.jsx#L50](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/components/Layout.jsx#L50), [ThreatCard.jsx#L13-L56](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/components/ThreatCard.jsx#L13-L56), [AmenintareDetaliuPage.jsx#L37-L76](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/pages/AmenintareDetaliuPage.jsx#L37-L76), [NotFoundPage.jsx#L7](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/pages/NotFoundPage.jsx#L7), [App.jsx#L15](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/frontend/src/App.jsx#L15), [tw.json](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/tw.json) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md#L172-L199](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/README.md?plain=1#L172-L199), [ai-log/etapa-08.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/89a4db3298d21255664626a346d41da41d9204f5/ai-log/etapa-08.md?plain=1) | read |
| S8-R8 | commit "Stage 8" pushed | [commit Stage 8](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/89a4db3298d21255664626a346d41da41d9204f5) | commit history |

## Stage 9: own backend
json-server is gone. The API is an Express 5 server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart (stage 10 moves it to MariaDB). The frontend works as
before; `api.js` now reads the `{ "error": "..." }` message sent by the
server, so the detail page of a missing id shows "Amenințarea nu există".
`frontend/db.json`, the `api` script and the `json-server` package were
removed from `frontend/`.

| Method and route | Success | Errors |
| --- | --- | --- |
| `GET /amenintari` | 200, the list | |
| `GET /amenintari/:id` | 200, one threat | 400 invalid id, 404 missing |
| `POST /amenintari` | 201, the new threat with its id | 400 invalid data |
| `PATCH /amenintari/:id` | 200, the changed threat | 400, 404 |
| `DELETE /amenintari/:id` | 204, no body | 400, 404 |
| `GET /health` | 200, `{ "status": "ok" }` | |

The server checks everything it receives (`backend/src/validation.js`):
`titlu` is required, at most 100 characters; `severitate` is one of
Critical / High / Medium / Low (the same list as `frontend/src/constants.js`,
default Medium); `remediat` is true or false (default false); `sursa` is
optional text, at most 50 characters. Any other field (`id`, `user_id`, ...)
is ignored. Every error has the same shape: `{ "error": "..." }`.

`app.js` (middleware, routes, 404, error handler) is separate from
`server.js` (starts the server on `PORT`, default 3001). The allowed origin
is read from `CORS_ORIGIN` (default `http://localhost:5173`), see
`backend/.env.example`.

### How to run
```
cd backend && npm install && npm run dev     # terminal 1, port 3001
cd frontend && npm install && npm run dev    # terminal 2, port 5173
```
Check that the API runs: open http://localhost:3001/health

### Testing the API with curl (Git Bash)
```
curl -s -w ' -> %{http_code}\n' http://localhost:3001/amenintari
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/amenintari \
  -H "Content-Type: application/json" \
  -d '{"titlu":"Din curl","severitate":"High","sursa":"Network Scan"}'
curl -s -w ' -> %{http_code}\n' http://localhost:3001/amenintari/6
curl -s -w ' -> %{http_code}\n' -X PATCH http://localhost:3001/amenintari/6 \
  -H "Content-Type: application/json" -d '{"remediat":true}'
curl -s -w ' -> %{http_code}\n' -X DELETE http://localhost:3001/amenintari/6
curl -s -w ' -> %{http_code}\n' http://localhost:3001/amenintari/6
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/amenintari \
  -H "Content-Type: application/json" -d '{"titlu":""}'
```
Expected codes: 200, 201, 200, 200, 204, 404, 400.

### Stage 9: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json#L7-L10](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/backend/package.json#L7-L10), [server.js#L3-L7](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/backend/src/server.js#L3-L7) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [routes/amenintari.js#L16-L71](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/backend/src/routes/amenintari.js#L16-L71) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js#L1-L66](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/backend/src/validation.js#L1-L66), [routes/amenintari.js#L43-L51](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/backend/src/routes/amenintari.js#L43-L51) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json#L6-L11](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/frontend/package.json#L6-L11), [api.js#L11-L17](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/frontend/src/api.js#L11-L17) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js#L7-L9 (cors)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/backend/src/app.js#L7-L9) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md#L214-L265](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/README.md?plain=1#L214-L265), [ai-log/etapa-09.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/d375a725da2eb48675bb8710949e6a7a42e00bc7/ai-log/etapa-09.md?plain=1) | read |
| S9-R7 | commit "Stage 9" pushed | [commit Stage 9](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/d375a725da2eb48675bb8710949e6a7a42e00bc7) | commit history |

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables, with foreign keys,
parameterized queries and a JOIN that brings the department name with every
threat. Editing is done on the detail page, so CRUD is complete: add (form on
the list page), list, edit (detail page), toggle (list) and delete (list and
detail page). Data now survives a restart of the server and of the container.

| Table | Columns | Rules |
| --- | --- | --- |
| `users` | `id`, `nume`, `email` (unique), `parola_hash`, `created_at` | demo user `1` until stage 11 |
| `departamente` | `id`, `nume` (unique) | Security Operations Center, Incident Response, Network Security |
| `amenintari` | `id`, `user_id`, `departament_id`, `titlu` VARCHAR(100), `remediat` BOOLEAN, `severitate` ENUM('Critical','High','Medium','Low'), `sursa` VARCHAR(50), `created_at` | `user_id` → `users` ON DELETE CASCADE; `departament_id` → `departamente` ON DELETE SET NULL (a threat can be unassigned) |

The schema and the starting data (the same five threats as before) are in
`database/schema.sql`, run by the container on its first start. The ENUM has
the same values as `SEVERITATI` in `backend/src/validation.js` and
`frontend/src/constants.js`.

What changed in the API (`backend/`):
- `src/db.js` creates a connection pool (`mysql2`); `server.js` loads
  `backend/.env` with `dotenv` and runs `SELECT 1` before listening, so a
  stopped database gives a clear message instead of a server without data;
- every query uses `?` placeholders, the values travel separately from the
  SQL text; in `PATCH` the column names come only from the keys accepted by
  `valideazaAmenintare`, never from the client;
- `SELECT_AMENINTARE` (`LEFT JOIN departamente`) is reused for the list, the
  detail and the answer after `POST` / `PATCH`, so every response has
  `departament_nume` and `created_at`; `remediat` is turned from 0 / 1 into
  `true` / `false`;
- new route `GET /departamente` (key `categories` in `tw.json`);
- a `departament_id` that does not exist becomes `400 "Departamentul nu
  există"` (error `ER_NO_REFERENCED_ROW_2`), not a 500;
- the list comes ordered from the server: active threats first, newest first.

In the frontend, `ThreatForm` is reused for adding and editing (props
`initial`, `onSubmit`, `submitLabel`, `resetDupaSalvare`, `arataStatus`) and
has a new select for the department (`form-departament_id`). The card shows
the department next to the severity badge. The detail page shows the
department, the detection time and the remediation deadline computed from
`created_at`, and has **Editează** (`detail-edit`) and **Șterge**
(`detail-delete`, asks for confirmation, then goes back to the list).

### How to run
Docker Desktop must be installed and running.
```
cp .env.example .env            # root: passwords used to create the database
docker compose up -d            # wait until "docker compose ps" shows healthy
cd backend
cp .env.example .env            # the same DB_* values as the root .env
npm install                     # adds mysql2 and dotenv
npm run dev                     # terminal 1, http://localhost:3001
cd frontend && npm run dev      # terminal 2, http://localhost:5173
```
`.env` files are never committed (root `.gitignore`); only `.env.example`
is on GitHub. The app connects with its own user (`DB_USER`), not root.

| Command | What it does |
| --- | --- |
| `docker compose up -d` | starts the database in the background |
| `docker compose ps` | shows whether it runs and is healthy |
| `docker compose logs -f db` | follows the database log |
| `docker compose down` | stops the container, keeps the data |
| `docker compose down -v` | stops it and deletes the data; `schema.sql` runs again on the next `up -d` (reset to the sample data) |

Check the data directly in the database (the password is `DB_PASSWORD` from `.env`):
```
docker compose exec db mariadb -u cybersecurity -p cybersecurity -t -e "SELECT a.id, a.titlu, a.remediat, a.severitate, d.nume AS departament_nume FROM amenintari a LEFT JOIN departamente d ON d.id = a.departament_id"
```

### Testing the protections with curl (Git Bash)
Since Stage 11, `/amenintari` needs a token: first get `$TOKEN` as shown in
[Testing with curl](#testing-with-curl-git-bash) (Stage 11). Without the
`Authorization` header these commands answer 401; `/departamente` stays public.
```
curl -s -w ' -> %{http_code}\n' http://localhost:3001/departamente
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/amenintari \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" -d '{"titlu":"Lab","departament_id":99}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/amenintari \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" -d "{\"titlu\":\"x'); DROP TABLE amenintari; --\"}"
curl -s -w ' -> %{http_code}\n' -H "Authorization: Bearer $TOKEN" \
  "http://localhost:3001/amenintari/1%20OR%201=1"
```
Expected: 200 with the three departments; 400 "Departamentul nu există";
201 with the title saved as plain text (the table is still there); 400 "Id invalid".

Persistence test: add a threat, stop the API (Ctrl + C), start it again and
refresh: the threat is still there. Then `docker compose down` and
`docker compose up -d`: the data stays, because it lives in the `db_data` volume.

### Stage 10: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L22-L54](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/database/schema.sql#L22-L54) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L19-L23 (volume)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/docker-compose.yml#L19-L23), [docker-compose.yml#L31-L32](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/docker-compose.yml#L31-L32) | restart, refresh |
| S10-R3 | list shows the department name via JOIN | [routes/amenintari.js#L10-L17 (SELECT_AMENINTARE)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/backend/src/routes/amenintari.js#L10-L17), [routes/departamente.js](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/backend/src/routes/departamente.js), [ThreatCard.jsx#L35-L38](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/frontend/src/components/ThreatCard.jsx#L35-L38) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [AmenintareDetaliuPage.jsx#L56-L73](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/frontend/src/pages/AmenintareDetaliuPage.jsx#L56-L73), [AmenintareDetaliuPage.jsx#L114-L216](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/frontend/src/pages/AmenintareDetaliuPage.jsx#L114-L216), [AmenintariPage.jsx#L52-L81](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/frontend/src/pages/AmenintariPage.jsx#L52-L81) | try each |
| S10-R5 | no SQL built from client values | [routes/amenintari.js (all queries use ?)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/backend/src/routes/amenintari.js#L24-L109), [validation.js#L60-L69](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/backend/src/validation.js#L60-L69) | search for ${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/.gitignore), [backend/.env.example](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/backend/.env.example), [.env.example](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/.env.example) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/docker-compose.yml), [database/schema.sql#L56-L72 (sample data)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/database/schema.sql#L56-L72) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md#L279-L362](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/README.md?plain=1#L279-L362), [ai-log/etapa-10.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/aac7848000d10f3ad5d59831854756f5852d32a3/ai-log/etapa-10.md?plain=1) | read |
| S10-R9 | commit "Stage 10" pushed | [commit Stage 10](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/aac7848000d10f3ad5d59831854756f5852d32a3) | commit history |

## Stage 11: authentication
Register and login with hashed passwords and JWT. Every threat belongs to a
user, and the user id always comes from the token, never from the request
body. Demo accounts: ana@cybersecurity.local and bogdan@cybersecurity.local,
password parola123. Ana owns threats 1–3, Bogdan owns threats 4–5, so the
two lists are completely separate.

What changed in the API (`backend/`):
- passwords are saved with `bcryptjs` (cost 10, random salt), only as a
  `$2b$10$...` hash in `users.parola_hash`; the hash never leaves the server
  (`userPublic` keeps only `id`, `nume`, `email`);
- `src/routes/auth.js`: `POST /auth/register` (`nume`, `email`, `parola`;
  201 with `{ token, user }`, 409 if the email is taken), `POST /auth/login`
  (401 with the same message, "Email sau parolă greșită", for a wrong password
  and for an unknown email), `GET /auth/me` (current user, used after a refresh);
- `src/middleware/auth.js`: `requireAuth` checks `Authorization: Bearer <token>`
  with `jwt.verify` and sets `req.user`; everything under `/amenintari` needs it
  (401 without a token or with an invalid / expired one);
- `routes/amenintari.js`: `DEMO_USER_ID` is gone; every query filters with
  `AND user_id = req.user.id`. Another user's threat answers 404 (not 403) on
  read, update and delete, so its existence is not confirmed. A `user_id` sent
  by the client is ignored, because `valideazaAmenintare` keeps only known fields;
- `server.js` refuses to start if `JWT_SECRET` is missing or shorter than 32
  characters (no default secret that could be guessed).

In the frontend:

| File | What it does |
| --- | --- |
| `src/api.js` | saves the token in `localStorage`, sends it on every request, logs out on a 401 from a protected route |
| `src/auth/AuthContext.jsx` | current user, `login`, `register`, `logout`; on start checks a saved token with `/auth/me` |
| `src/auth/ProtectedRoute.jsx` | sends visitors to `/login` and remembers the page they asked for |
| `src/pages/LoginPage.jsx`, `RegisterPage.jsx` | the two forms (`login-email`, `login-password`, `login-submit`, `login-error`) |
| `src/components/Layout.jsx` | header with the user's name and **Ieșire** (`logout`), or **Autentificare** / **Cont nou** for visitors |

The list (`/`) and the detail page (`/amenintari/:id`) are private; `/despre`,
`/login` and `/register` are public. After login the app opens the page that
was asked for before the redirect.

Trade-off: the token is kept in `localStorage` for simplicity. Any script that
runs in the page can read it (XSS); real apps prefer an `httpOnly` cookie.

### How to run
```
cd backend
npm install                     # adds bcryptjs and jsonwebtoken
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
                                # put the result in backend/.env as JWT_SECRET,
                                # plus JWT_EXPIRES_IN=2h (see .env.example)
cd ..
docker compose down -v          # the schema changed: two demo users with hashes
docker compose up -d
cd backend && npm run dev       # terminal 1, http://localhost:3001
cd frontend && npm run dev      # terminal 2, http://localhost:5173
```

### Testing with curl (Git Bash)
```
TOKEN=$(curl -s -X POST localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@cybersecurity.local","parola":"parola123"}' \
  | node -pe "JSON.parse(require('fs').readFileSync(0)).token")
curl -s -w ' -> %{http_code}\n' localhost:3001/amenintari                                     # 401
curl -s -w ' -> %{http_code}\n' -H "Authorization: Bearer $TOKEN" localhost:3001/amenintari   # Ana's 3 threats
curl -s -w ' -> %{http_code}\n' -H "Authorization: Bearer $TOKEN" localhost:3001/amenintari/4 # Bogdan's: 404
curl -s -w ' -> %{http_code}\n' -X DELETE -H "Authorization: Bearer $TOKEN" localhost:3001/amenintari/4  # 404
curl -s -w ' -> %{http_code}\n' -X POST localhost:3001/auth/login -H "Content-Type: application/json" \
  -d '{"email":"ana@cybersecurity.local","parola":"gresita"}'                                 # 401
curl -s -w ' -> %{http_code}\n' -X POST localhost:3001/auth/login -H "Content-Type: application/json" \
  -d '{"email":"nimeni@cybersecurity.local","parola":"parola123"}'                            # 401, same message
echo $TOKEN | cut -d. -f2 | base64 -d 2>/dev/null; echo                                         # token payload: sub, email, iat, exp
docker compose exec db mariadb -u cybersecurity -p cybersecurity -t -e "SELECT id, email, parola_hash FROM users"
```

### Stage 11: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js#L30-L69](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/routes/auth.js#L30-L69), [database/schema.sql#L62-L67](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/database/schema.sql#L62-L67) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L72-L90](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/routes/auth.js#L72-L90) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L26](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/app.js#L26), [middleware/auth.js](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/middleware/auth.js), [server.js#L7-L13 (JWT_SECRET check)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/server.js#L7-L13) | curl without header |
| S11-R4 | two users see different lists | [routes/amenintari.js#L49-L56 (req.user.id)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/routes/amenintari.js#L49-L56) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/amenintari.js#L33-L46 (loadAmenintare)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/routes/amenintari.js#L33-L46) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [routes/amenintari.js](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/backend/src/routes/amenintari.js) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L12-L28](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/frontend/src/auth/AuthContext.jsx#L12-L28), [Layout.jsx#L25-L28](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/frontend/src/components/Layout.jsx#L25-L28), [ProtectedRoute.jsx](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/frontend/src/auth/ProtectedRoute.jsx) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md#L378-L450](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/README.md?plain=1#L378-L450), [ai-log/etapa-11.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/e2da767be67e92a55e2c95f4fa4368b7317a7b48/ai-log/etapa-11.md?plain=1) | read |
| S11-R9 | commit "Stage 11" pushed | [commit Stage 11](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/e2da767be67e92a55e2c95f4fa4368b7317a7b48) | commit history |

## Stage 12: Docker Compose
The whole app runs with one command: nginx serves the built frontend,
Node runs the API, MariaDB keeps the data.

```
cp .env.example .env     # then change the passwords and JWT_SECRET
docker compose up --build
```

App: http://localhost:8080 · API: http://localhost:3001 · demo accounts:
ana@cybersecurity.local / bogdan@cybersecurity.local, password parola123.

| Service | Built from | Port on the computer | What it does |
| --- | --- | --- | --- |
| `db` | `mariadb:11.4` | none (internal network only) | data in the `db_data` volume; `database/schema.sql` runs on the first start |
| `backend` | `backend/Dockerfile` (`node:22-alpine`, `npm ci --omit=dev`, runs as `node`, not root) | 3001 | the Express API; starts only after `db` is healthy and also retries the connection 10 times |
| `frontend` | `frontend/Dockerfile` (build with Node, then only `dist/` in `nginx:1.27-alpine`) | 8080 | the React build; `try_files` sends every unknown path (e.g. `/amenintari/1`) to `index.html` |

Two addresses that are easy to mix up:
- inside the compose network the backend reaches the database as `db` (`DB_HOST: db`), not `localhost`;
- the React code runs in the browser, so `VITE_API_URL` is `http://localhost:3001`, not
  `http://backend:3001`. Vite writes it into the JS files at build time, so it is a build
  argument (`ARG`), and `CORS_ORIGIN` is `http://localhost:8080`, the Docker frontend.

Secrets come only from `.env` (not on Git). `${JWT_SECRET:?...}` makes compose refuse to
start and say which variable is missing. The values in `.env.example` start the app as
they are, but they are public test values.

| Command | What it does |
| --- | --- |
| `docker compose up --build` | builds the images and starts everything |
| `docker compose ps` | state of the three services |
| `docker compose logs -f backend` | follow the API log |
| `docker compose down` | stops everything, keeps the data |
| `docker compose down -v` | also deletes the database, so `schema.sql` runs again |

For development I still use `npm run dev` (instant reload). The database port is no
longer published; for the backend started with `npm run dev` (or a SQL client), uncomment
the `ports` section of `db` in `docker-compose.yml`.

### Stage 12: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S12-R1 | on a clean clone, compose up --build starts all three services | [docker-compose.yml](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/docker-compose.yml), [backend/Dockerfile](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/backend/Dockerfile), [frontend/Dockerfile](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/frontend/Dockerfile), [server.js#L17-L33 (retries)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/backend/src/server.js#L17-L33) | clone, cp .env.example .env, up |
| S12-R2 | app opens on 8080 and login works | [docker-compose.yml#L41 (CORS_ORIGIN)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/docker-compose.yml#L41), [docker-compose.yml#L60 (VITE_API_URL)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/docker-compose.yml#L60) | open localhost:8080 |
| S12-R3 | refresh on a detail page is not a 404 | [frontend/nginx.conf#L8-L10 (try_files)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/frontend/nginx.conf#L8-L10) | refresh /amenintari/1 |
| S12-R4 | data survives compose down + up | [docker-compose.yml#L24 (db_data)](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/docker-compose.yml#L24) | down, up, check |
| S12-R5 | .env.example in the repo, .env not | [.env.example](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/.env.example), [.gitignore#L3](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/.gitignore#L3) | repo file list |
| S12-R6 | package-lock.json committed for both projects | [backend/package-lock.json](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/backend/package-lock.json), [frontend/package-lock.json](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [README.md#L472-L510](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/README.md?plain=1#L472-L510), [ai-log/etapa-12.md](https://github.com/LilianaC18/CybersecurityManagementSystem/blob/858381c63e8be17948f6805d90588bcab675a779/ai-log/etapa-12.md?plain=1) | read |
| S12-R8 | commit "Stage 12" pushed | [commit Stage 12](https://github.com/LilianaC18/CybersecurityManagementSystem/commit/858381c63e8be17948f6805d90588bcab675a779) | commit history |

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation
