# Towo Global

Two businesses, one website:

- **Towo Motors**: clean, inspected petrol cars (`/`)
- **Towo Home**: beds, mattresses, pillows and home decor (`/living`)

Built with Next.js (App Router) + TypeScript + Tailwind CSS v4 + Prisma + SQLite
(Neon Postgres later) + Framer Motion.

## 1. First run

You need Node.js 20 or newer.

```bash
npm install
cp .env.example .env        # on Windows: copy .env.example .env
npx prisma db push          # creates the SQLite database file
npm run db:seed             # adds the sample cars and home products
npm run dev                 # opens at http://localhost:3000
```

If you skip the database steps the site still works: it shows the sample data
from `prisma/seed-data.ts` until the database is ready.

## 2. Where things are

| What you want to change | File |
| --- | --- |
| Phone, WhatsApp number, address, hours, owner name, social links | `lib/site.ts` |
| Colours and fonts | `app/globals.css` (the `@theme` block) |
| Motors landing page | `app/page.tsx` |
| Home (beds) landing page | `app/living/page.tsx` |
| Car and product detail pages | `app/cars/[slug]`, `app/shop/[slug]` |
| About, Pathway, Contact | `app/about`, `app/pathway`, `app/contact` |
| Top section animations | `components/MotorsHero.tsx`, `components/HomeHero.tsx` |
| CEO Briefing + "no agent fee" animation | `components/CeoBrief.tsx`, `components/PriceExplainer.tsx` |
| Cars and products (sample data) | `prisma/seed-data.ts` |
| Database tables | `prisma/schema.prisma` |
| Logo, hero video, brand logos | `public/` |

## 3. Managing cars and products

```bash
npm run db:studio
```

Opens Prisma Studio in your browser. Add, edit or delete rows in the `Car` and
`Product` tables. Put a photo URL in `imageUrl` to replace the drawn
placeholder. Set `sold` to true to hide a car.

## 4. Moving to Neon Postgres

1. Create a project at neon.tech and copy the connection string.
2. In `prisma/schema.prisma` change `provider = "sqlite"` to `provider = "postgresql"`.
3. Put the connection string in `.env` as `DATABASE_URL`.
4. Run `npx prisma db push` and `npm run db:seed`.

## 5. Useful commands

```bash
npm run dev         # development server
npm run build       # production build
npm run start       # run the production build
npm run typecheck   # TypeScript check
```

## 6. Suggested next steps

1. Admin dashboard (login, add/edit cars and products, upload photos).
2. Real photos for every car and product.
3. Replace the sample reviews with real customer reviews.
4. Add the owner's name, role and signature in `lib/site.ts`.
5. Deploy to Vercel and connect your own domain.
