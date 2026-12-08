# 🧭 JournyMate — Travel Smarter. Explore More.

A full-stack travel booking project: a **React (Vite)** frontend with a dark theme and a
modular **Express.js** REST API. Users can browse journeys, temples and destinations,
book trips, leave reviews and manage bookings; authorized admins manage everything from
an admin panel.

> College project. No real payments happen anywhere.

## ✨ Features

**Users**
- Home, Journeys (search, sort, wishlist), Journey Details + reviews
- Temples, Destinations, Gallery, FAQ, Contact, About
- Booking form with travel mode (Flight / Train / Bus / Cab), price calculation and cancel
- Register / Login, **My Bookings** (view + cancel), newsletter signup

**Admin** (one unified login page; the server decides who is an admin)
- Dashboard stats (journeys, bookings, cancellations, revenue)
- Add / delete journeys
- View and cancel all bookings

## 🏗️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, React Router 7, Vite, Bootstrap 5 |
| Backend | Node.js, Express 5, CORS, bcryptjs, dotenv |
| Database | MongoDB (Mongoose) for **users & bookings**; other data (journeys, temples, reviews, …) is in-memory in `backend/data/` |
| Structure | `routes/ → controllers/ → models | data/` |

If MongoDB is not running, the backend automatically falls back to in-memory storage
(data resets on restart).

## 🚀 Getting Started

**Requirements:** Node.js 18+ and (optionally) MongoDB.

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env     # then edit the values (Windows: copy .env.example .env)
npm run dev              # http://localhost:5000

# 2. Frontend (new terminal, project root)
npm install
npm run dev              # http://localhost:5173
```

Optional: set `VITE_API_URL` in a root `.env` file if the backend is not on `http://localhost:5000`.

## 🔐 Configuration (`backend/.env`)

| Variable | Purpose |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGO_URI` | MongoDB connection string (local or Atlas) |
| `ADMIN_KEY` | Key checked by `requireAdmin` (`x-admin-key` header) |
| `ADMIN_PASSWORD` | Password for the 3 seeded admin accounts |

`backend/.env` is git-ignored — never commit it. Only `.env.example` is tracked.

## 🔑 Accounts

| Role | Login |
|---|---|
| Demo user | `demo@journymate.com` / `demo1234` |
| Admins | `pratik@`, `tirth@`, `vivak@journymate.com` with the `ADMIN_PASSWORD` you set (default `admin123` if not set — change it) |

Registration can only create normal users; admin status is decided on the server.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check + storage mode |
| POST | `/api/auth/register` | Create a user |
| POST | `/api/auth/login` | Login (user or admin) |
| GET | `/api/user/journeys`, `/api/user/journeys/:id` | Journeys |
| POST | `/api/user/bookings` | Create a booking |
| GET | `/api/user/bookings/by-email/:email` | A user's bookings |
| PATCH | `/api/user/bookings/:id/cancel` | Cancel a booking |
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/stats`, `/api/admin/bookings` | 🔒 Admin only |
| POST / DELETE | `/api/admin/journeys`, `/api/admin/journeys/:id` | 🔒 Admin only |
| PATCH | `/api/admin/bookings/:id/cancel` | 🔒 Admin only |
| GET | `/api/temples?search=`, `/api/destinations?type=`, `/api/gallery?category=`, `/api/faq` | Content |
| GET / POST | `/api/reviews` | Reviews |
| POST | `/api/contact`, `/api/newsletter/subscribe` | Forms |

## 📁 Structure

```
JournyMate/
├── src/                 # React app (components, context, pages/user, pages/admin, utils)
├── public/images/       # journey / temple / destination photos
├── backend/
│   ├── server.js
│   ├── config/db.js     # MongoDB connection + admin seeding
│   ├── models/          # User, Booking (Mongoose)
│   ├── middleware/      # adminAuth (x-admin-key)
│   ├── routes/          # one router per resource
│   ├── controllers/     # request handlers
│   ├── data/            # in-memory data + fallback stores
│   └── .env.example
└── index.html
```

## ⚠️ Known limitations (student project)

- Admin API protection is a shared key, not JWT; the login "token" is not a signed token.
- Some user routes (e.g. listing/cancelling bookings) don't verify ownership.
- Journeys, reviews and other content are not persisted to MongoDB yet.

## 📄 License

ISC — educational project.
