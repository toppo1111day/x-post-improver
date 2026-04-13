# Rapid MVP Starter

Personal rapid MVP template for launching small web services quickly.

## Stack

- Next.js (App Router)
- TypeScript (strict mode)
- TailwindCSS
- Supabase
- Vercel deployment ready
- npm

## Purpose

This repository is designed to help you start and ship new web ideas in minutes with:

- simple architecture
- reusable UI primitives
- minimal dependencies
- production-ready defaults

## Features Included

- Pages: `/`, `/about`, `/contact`, `/privacy`, `/terms`, custom 404
- Reusable layout: header, footer, responsive navigation
- Reusable components: button, card, input, textarea, loading, error, empty state
- Contact form with validation, loading/success/error states
- API route to store contact messages in Supabase (`POST /api/contact`)
- Basic SEO metadata + Open Graph image

## Folder Structure

```text
.
├── public/
│   └── og-image.svg
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── api/contact/route.ts
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── footer.tsx
│   │   │   ├── header.tsx
│   │   │   └── nav-links.ts
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── empty-state.tsx
│   │       ├── error-message.tsx
│   │       ├── input.tsx
│   │       ├── loading-state.tsx
│   │       └── textarea.tsx
│   ├── features/
│   │   └── contact/
│   │       ├── contact-form.tsx
│   │       ├── contact-service.ts
│   │       └── validation.ts
│   ├── lib/
│   │   └── supabase-server.ts
│   └── types/
│       ├── contact.ts
│       └── supabase.ts
├── supabase/
│   └── schema.sql
├── .env.example
├── .prettierignore
├── .prettierrc
└── README.md
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill values:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_APP_NAME=
NEXT_PUBLIC_APP_URL=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Supabase Setup

Run SQL in your Supabase SQL Editor:

```sql
create extension if not exists "pgcrypto";

create table if not exists public.contacts (
	id uuid primary key default gen_random_uuid(),
	name text not null,
	email text not null,
	message text not null,
	created_at timestamp with time zone not null default now()
);
```

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Quality Commands

```bash
npm run lint
npm run format:check
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Set environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_APP_NAME`
   - `NEXT_PUBLIC_APP_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Deploy.

For CLI deploy (optional):

```bash
npm i -g vercel
vercel
```
