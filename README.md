# Havenly — Real Estate Portal

A full-stack real estate listings portal: MERN stack (MongoDB, Express, React, Node).

## Features

- **Property listings** with images, price, area, bedrooms/bathrooms, amenities
- **Filters**: keyword search, city, listing type (sale/rent), property type, price range, bedrooms, sorting, pagination
- **Contact owner**: logged-in users can send an inquiry straight to a listing's owner
- **Favorites**: save/unsave properties, view them on a dedicated page
- **Roles**: `user` (browse/save/contact), `owner` (add/edit/delete their own listings), `admin` (approve/reject listings, manage users)
- **Admin panel**: stats overview, approve/reject properties, block/delete users
- Listings go through a **Pending → Approved/Rejected** review flow before appearing publicly

## Tech stack

- Frontend: React 18 + Vite + Tailwind CSS + React Router
- Backend: Node.js + Express + JWT auth
- Database: MongoDB (Mongoose)

## Project structure

```
realestate-portal/
  backend/     Express API (auth, properties, favorites, inquiries, admin)
  frontend/    React app (Vite + Tailwind)
```

---

## 1. Local setup

### Database
Create a free MongoDB Atlas cluster: https://www.mongodb.com/cloud/atlas
- Create a database user + password
- Network Access → allow access from anywhere (0.0.0.0/0) for simplicity
- Copy your connection string, e.g.
  `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/realestate`

### Backend
```bash
cd backend
cp .env.example .env
# edit .env: paste your MONGO_URI, set a random JWT_SECRET
npm install
npm run seed     # optional: creates an admin (admin@example.com / admin123) + sample listings
npm run dev       # starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.example .env    # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev              # starts on http://localhost:5173
```

Open http://localhost:5173. Log in as the seeded admin to see the admin panel, or register a new account (choose "List my properties" to get owner permissions).

---

## 2. Deployment (all free-tier)

### Step A — Database: MongoDB Atlas
Already set up above. Keep the connection string handy.

### Step B — Backend: Render
1. Push this repo to GitHub.
2. On [render.com](https://render.com) → New → Web Service → connect your repo, root directory `backend`.
3. Render will detect `render.yaml` (or set manually):
   - Build command: `npm install`
   - Start command: `npm start`
4. Add environment variables in the Render dashboard:
   - `MONGO_URI` — your Atlas connection string
   - `JWT_SECRET` — any long random string
   - `JWT_EXPIRES_IN` — `7d`
   - `CLIENT_URL` — your Vercel frontend URL (add after step C, then redeploy)
5. Deploy. Note the resulting URL, e.g. `https://havenly-backend.onrender.com`.

*(Alternative to Render: Railway works the same way — new project from repo, root `backend`, same env vars.)*

### Step C — Frontend: Vercel
1. On [vercel.com](https://vercel.com) → New Project → import the repo, root directory `frontend`.
2. Framework preset: Vite. Build command `npm run build`, output directory `dist` (Vercel auto-detects this).
3. Add environment variable:
   - `VITE_API_URL` — `https://<your-render-backend-url>/api`
4. Deploy. Vercel gives you a URL like `https://havenly.vercel.app`.
5. Go back to Render and set `CLIENT_URL` to this Vercel URL, then redeploy the backend (needed for CORS).

### Step D — Seed production data (optional)
From your local machine, temporarily point `backend/.env`'s `MONGO_URI` at the same Atlas cluster used in production and run:
```bash
npm run seed
```
This creates the demo admin account and two sample listings directly in your production database.

---

## Notes & possible next steps

- Images are stored as URLs (paste an image link when adding a property) rather than file uploads, to keep the free-tier deployment simple. Swapping in Cloudinary/S3 for real uploads is a natural next step.
- Add rate-limiting / email verification for production hardening.
- Add real email notifications (e.g. via Resend or Nodemailer) when an inquiry is submitted.
