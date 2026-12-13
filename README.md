# Utility Hub

A bilingual (English / Hindi) home-services booking platform for Alwar, Rajasthan.

**Live:** [utilityservicehub.vercel.app](https://utilityservicehub.vercel.app/en)

Customers browse home services (AC repair, appliance repair, plumbing, electrical, salon at home), see upfront starting prices, add services to a cart and book a technician in about two minutes, with no sign-up required. Admins sign in to a dashboard to manage bookings and technicians.

## Features

**Customer site**
- Service catalogue with a page for each service and its starting price
- Cart drawer, so several services can be booked together
- Booking form with address, preferred date and time, and an issue description, validated with React Hook Form and Zod
- Full English and Hindi versions with locale-based routes (`/en`, `/hi`) using next-intl
- Responsive layout with a sticky mobile booking bar, FAQ, testimonials and a "how it works" section
- Animations with Framer Motion

**Admin dashboard**
- Protected admin login
- Bookings list with status management
- Technician (worker) management
- Invoice generation for completed bookings

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js (App Router), React, TypeScript |
| UI | Tailwind CSS, shadcn/ui, Framer Motion, lucide icons |
| i18n | next-intl (English, Hindi) |
| State & forms | Zustand (cart, booking), React Hook Form, Zod |
| Backend | Supabase (Postgres, auth) |
| Hosting | Vercel |

## Project structure

```
src/
  app/[locale]/(public)/   customer pages: home, services, service detail, booking, success
  app/(admin)/admin/       admin login, bookings, workers
  components/features/     page sections (hero, services grid, cart drawer, FAQ...)
  services/                Supabase data access (bookings, services, admin)
  store/                   Zustand stores (cart, booking)
  validations/             Zod schemas
messages/                  en.json and hi.json translations
supabase/                  schema.sql and migration.sql
```

## Running locally

```bash
git clone https://github.com/parthdubey03/utility-hub.git
cd utility-hub
pnpm install
cp .env.local.example .env.local   # add your Supabase URL and anon key
# run supabase/schema.sql in your Supabase project's SQL editor
pnpm dev
```

## Contributors

Built by [Parth Dubey](https://github.com/parthdubey03) and [Kshitij Jain](https://github.com/kshitijjan).
