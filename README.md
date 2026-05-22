# Tech Accessories E-commerce

A complete Next.js App Router storefront for computer and mobile accessories with Prisma, PostgreSQL, Auth.js/NextAuth, Cash on Delivery checkout, and an admin dashboard.

## Install

```bash
npm install
```

## Environment

Copy `.env.example` to `.env` and fill in the values.

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/tech_accessories_ecommerce?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="replace-with-a-long-random-secret"
```

Generate a secret:

```bash
openssl rand -base64 32
```

## Database

```bash
npm run prisma:migrate -- --name init
npm run prisma:seed
```

Seeded admin login:

- Email: `admin@techaccessories.com`
- Password: `admin12345`

Seeded customer login:

- Email: `customer@example.com`
- Password: `customer12345`

## Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Vercel Deployment

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Create a PostgreSQL database, for example Vercel Postgres, Neon, Supabase, or Railway.
3. Import the repository in Vercel.
4. Add environment variables in Vercel Project Settings:
   - `DATABASE_URL`
   - `NEXTAUTH_URL` set to your production domain, for example `https://your-app.vercel.app`
   - `NEXTAUTH_SECRET`
5. Run migrations against production:

```bash
npm run prisma:deploy
```

6. Optional: run the seed command locally against the production database once:

```bash
npm run prisma:seed
```

7. Deploy. The build command is `npm run build`.
