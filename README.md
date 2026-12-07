# Spyder & Co — Official Web Platform

Flagship company website and Admin Console for **Spyder & Co**, covering:
- **Heavy Tipper Fleet**: Tata Prima, Ashok Leyland Captain, BharatBenz, AVTR
- **Excavators & Earthmoving**: Volvo EC210, Hitachi 210, JCB JS 140, Hyundai 210
- **Own Crusher Unit & Construction Materials**: M-Sand, P-Sand, 20mm, 40mm & 12mm Aggregates
- **Spyder Construction Blocks**: 4", 6", and 8" Vibro-Compacted Solid Blocks
- **Spyderzlink Omni Bus**: Udumalpet ↔ Chennai Nightly Luxury Coaches & Charters

## Local Development

```bash
npm install
cp .env.example .env
npx prisma db push
npx prisma db seed
npm run dev
```

- Website: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/admin/login`

## Deploying to Vercel or Netlify

1. Import `https://github.com/AAKASH3300/Spyder-and-Co.git` into **Vercel** or **Netlify**.
2. Set environment variables:
   - `AUTH_SECRET` (long random string)
   - `ADMIN_SEED_EMAIL` & `ADMIN_SEED_PASSWORD`
   - `DATABASE_URL` (for persistent Admin CRUD & Enquiries in serverless hosting, attach a **PostgreSQL** database such as Neon / Vercel Postgres / Supabase, run `npm run db:postgres && npx prisma db push && npx prisma db seed`; switch back to local SQLite anytime with `npm run db:sqlite`).
3. Note: Even before connecting a live production database, public pages gracefully fall back to the default catalog & settings so preview deployments render cleanly.
