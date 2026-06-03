# Noir — Premium Restaurant Website

A modern, production-ready full-stack restaurant website with a dark-luxury theme,
gold accents, and smooth animations.

- **Frontend:** React 18 · Vite · Tailwind CSS v4 · React Router · Framer Motion ·
  React Hook Form · Axios · react-hot-toast
- **Backend:** Node.js · Express · MongoDB · Mongoose · JWT auth

---

## Project Structure

```
react-website/
├── src/                  # React frontend
│   ├── components/        # Navbar, Hero, Footer, MenuCard, … + ui/ primitives
│   ├── pages/             # Home, About, Menu, Gallery, Reservation, Contact, Admin
│   ├── layouts/           # MainLayout (Navbar + Footer)
│   ├── routes/            # AppRoutes (lazy-loaded, code-split)
│   ├── services/          # axios instance + API services
│   ├── hooks/             # useScrollPosition, useLockBodyScroll
│   ├── context/           # AuthContext
│   └── data/              # seed data for dishes, testimonials, gallery
├── server/               # Express + MongoDB API
│   └── src/
│       ├── models/  controllers/  routes/  middleware/  config/
│       ├── app.js  server.js  seed.js
└── index.html  vite.config.js  package.json
```

---

## Getting Started

### 1. Frontend

```bash
cd react-website
npm install
npm run dev
```

Opens at <http://localhost:5173>. Dev requests to `/api` are proxied to the
backend on port 5000 (see `vite.config.js`).

```bash
npm run build      # production build
npm run preview    # preview the build
npm run lint       # eslint
```

### 2. Backend

```bash
cd react-website/server
npm install
cp .env.example .env     # then edit values (MONGO_URI, JWT_SECRET, …)
npm run seed             # optional: seed menu items + admin user
npm run dev              # starts on http://localhost:5000
```

Requires a running MongoDB instance (local or MongoDB Atlas). Set `MONGO_URI`
accordingly in `.env`.

---

## API Endpoints

| Method | Endpoint              | Access | Description            |
| ------ | --------------------- | ------ | ---------------------- |
| GET    | `/api/menu`           | Public | List menu items        |
| POST   | `/api/menu`           | Admin  | Create menu item       |
| PUT    | `/api/menu/:id`       | Admin  | Update menu item       |
| DELETE | `/api/menu/:id`       | Admin  | Delete menu item       |
| POST   | `/api/reservations`   | Public | Create reservation     |
| GET    | `/api/reservations`   | Admin  | List reservations      |
| POST   | `/api/contact`        | Public | Send a message         |
| GET    | `/api/contact`        | Admin  | List messages          |
| POST   | `/api/auth/login`     | Public | Admin login (JWT)      |

Admin routes require an `Authorization: Bearer <token>` header.

---

## Notes

- Images use remote Unsplash URLs — an internet connection is needed to display them.
- Secrets live only in `server/.env` (never committed); `.env.example` documents them.
- Admin dashboard CRUD UI, and richer Menu/Gallery features are scaffolded and will
  be expanded in a later pass.
```
