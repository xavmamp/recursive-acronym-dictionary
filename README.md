# Recursive Acronym Dictionary

A community-curated catalog of recursive acronyms—acronyms that refer to themselves in their own definitions—built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Neon PostgreSQL**.

**Live Demo:** [recursive-acronym-dictionary.vercel.app]([https://vercel.app](https://recursive-acronym-dictionary.vercel.app/))

## Features

- **Live PostgreSQL Catalog:** Stores classic direct and mutually recursive acronyms (such as GNU, WINE, YAML, and HURD/HIRD) in [Neon](https://neon.tech) serverless Postgres.
- **Community Submissions:** Visitors can submit missing recursive acronyms directly through the web form.
- **Server-Side Recursion Validation:** Automatically verifies that a submitted expansion contains the acronym before saving it to the database.

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up environment variables:**

   Create a `.env.local` file in the root directory and add your PostgreSQL connection string:

   ```env
   DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

## Project Structure

- `app/page.tsx` — Server Component that fetches and renders acronyms from Neon
- `app/AddAcronymForm.tsx` — Client Component form for submitting new entries
- `app/actions.ts` — Server Action handling recursive validation and database inserts
- `app/globals.css` — Tailwind CSS entry point
- `db/data.json` — Reference dataset of classic recursive acronyms
