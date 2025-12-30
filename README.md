# SnippetVault

The coolest code snippet sharing platform. Built with Next.js 15, Neon Postgres, Drizzle ORM, and Tailwind CSS.

## Features

- 🚀 **Next.js App Router**: Fast, SEO-optimized, and modern.
- 🎨 **Beautiful UI**: Dark mode by default, neon-inspired aesthetic.
- 📝 **Syntax Highlighting**: Server-side highlighting with Shiki (supports 100+ languages).
- 🗄️ **Neon Database**: Serverless Postgres for infinite scalability.
- 🛡️ **Type Safe**: Full TypeScript support with Drizzle ORM.

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup**:
   Create a `.env.local` file in the root directory:
   ```env
   DATABASE_URL="postgres://<user>:<password>@<host>.neon.tech/neondb?sslmode=require"
   ```

3. **Database Migration**:
   Push the schema to your Neon database:
   ```bash
   npx drizzle-kit push
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## Deployment

This project is optimized for Vercel.

1. Push to GitHub.
2. Import project in Vercel.
3. Add `DATABASE_URL` to Vercel Environment Variables.
4. Deploy!

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, Lucide Icons
- **Database**: Neon (Postgres)
- **ORM**: Drizzle
- **Highlighting**: Shiki
