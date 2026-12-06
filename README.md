# rapim-web

Web app for **RAPIM TelkomGroup**, in Vue 3. One app with two faces:

- **Attendee** pages that look like the RAPIM mobile app: home with the
  AKHLAK banner and the *Explore RAPIM* menu, rundown, news, gallery,
  materials, Ask the BoE with upvotes, attendance check-in with a QR code and
  the browser location, the venue map, notifications, profile and settings,
  and a selfie with an event frame.
- **Admin panel** for the organizers (role `admin`): summary, news, rundown,
  answers for Ask the BoE, notifications and gallery.

It talks to [rapim-api](https://github.com/aulansah/rapim-api), the same
backend as the Flutter app [rapim-app](https://github.com/aulansah/rapim-app).
An account works in both.

| Login | Home | Presence |
| --- | --- | --- |
| ![Login](docs/screenshots/login.jpg) | ![Home](docs/screenshots/home.jpg) | ![Presence](docs/screenshots/presence.jpg) |

| Scan QR Code | Feedback | News |
| --- | --- | --- |
| ![Scan](docs/screenshots/presence-scan.jpg) | ![Feedback](docs/screenshots/feedback.jpg) | ![News](docs/screenshots/news.jpg) |

| Profile | Admin: dashboard |
| --- | --- |
| ![Profile](docs/screenshots/profile.jpg) | ![Admin](docs/screenshots/admin-dashboard.jpg) |

## Run it

You need Node 20+ and a running rapim-api.

```bash
# 1. Backend, in the rapim-api folder
docker compose up --build -d

# 2. Web, in this folder
npm install
npm run dev          # http://localhost:5173
```

Sign in with the demo accounts (password `rapim12345`): `auldy@rapim.test`
(attendee) or `admin@rapim.test` (admin). The login page has buttons that fill
them in.

The dev server forwards `/api` to `http://localhost:8080`. To point
elsewhere, copy `.env.example` to `.env` and set `VITE_API_PROXY`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm test` | Unit tests (Vitest) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the build locally |

Online, the app is deployed on Vercel: `vercel.json` forwards `/api/*` to
the backend on Render and sends every other path to `index.html`. Set the
Vercel **Production Branch** to `master`.

## How it is built

| Part | Choice |
| --- | --- |
| Framework | Vue 3 (`<script setup>`), Vite |
| State | Pinia: `auth` (session, role) |
| Routing | vue-router; `meta.auth`, `meta.guest` and `meta.admin` guard pages, admins land on `/admin` |
| HTTP | Small `fetch` wrapper in `src/api/client.js` |
| Maps | Leaflet with OpenStreetMap tiles. Free, no API key |
| QR | `qrcode` draws the attendance and feedback QR codes |
| Camera | `getUserMedia` + `BarcodeDetector` when the browser has both |
| Style | Plain CSS with RAPIM tokens (red `#E30613`), Poppins, own SVG icons |
| Tests | Vitest + jsdom |
| Serving | nginx in Docker, Vercel online |

Things worth noting:

- **One token refresh for many requests.** When several requests get 401 at
  once, they wait on a single `/api/auth/refresh` call and then retry. The
  backend rotates refresh tokens and treats a reused one as theft, so
  refreshing twice would log the user out. A test proves three failed
  requests trigger one refresh.
- **Same origin everywhere.** The browser always calls `/api`: the Vite proxy
  in development, nginx in Docker and a rewrite on Vercel forward it to the
  backend, so there is no CORS setup and the token never goes to another
  origin.
- **The server decides the check-in.** The page sends the QR value and the
  browser position; the backend checks the QR, the location and the
  geofence, and answers with a code that the page turns into a formal
  message.
- **Optimistic upvotes.** The vote count changes immediately and is rolled
  back if the request fails; this is safe because the backend vote is
  idempotent.
- **App deep links work on the web.** Notifications carry links such as
  `rapim://app/rundown`; `deepLinkToRoute` maps them to web routes and
  ignores anything else.
- **Admin pages are hidden, not trusted.** The router hides them from
  attendees, but the backend enforces the role (`403`).
- **Formal user-facing text.** Raw server errors are never shown; each page
  maps failures to a clear message.

```
src/
├── api/           client.js (fetch + bearer token + shared refresh)
├── stores/        auth
├── router/        routes and guards
├── layouts/       AttendeeLayout (bottom tabs), AdminLayout (sidebar)
├── views/
│   ├── attendee/  Home, Feedback, Presence, Maps, Profile, News, Rundown, Gallery,
│   │              Content, AskBoe, Selfie, Attendance, Notifications, Settings, Help
│   └── admin/     Dashboard, News, Rundown, Questions, Notifications, Gallery
├── components/    AppIcon, PageHeader, LoadState, QrCode, RapimLogo, toast, useLoad, format
└── styles/        main.css
tests/             client.test.js, format.test.js
```

## Git workflow

`master` (release, tagged), `qa` (testing), `dev` (integration), and one
`feature/<name>` branch per change, merged into `dev` with `--no-ff`.
Commits follow Conventional Commits. GitHub Actions runs `npm test` and
`npm run build` on every push to `master`, `qa` and `dev`.
