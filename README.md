# Recursive Acronym Dictionary

An interactive dictionary and explorer for recursive acronyms—acronyms that refer to themselves in their own definitions—built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Curated Dataset (`data.json`):** Includes classic direct and mutually recursive acronyms (such as GNU, WINE, YAML, and HURD/HIRD).
- **Interactive Expansion *(Coming Soon)*:** Click a recursive acronym inside its own definition to expand it infinitely.
- **Search & Filter *(Coming Soon)*:** Filter entries by domain or recursion type.

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

## Project Structure

- `app/page.tsx` — Main dictionary UI and card grid
- `app/globals.css` — Tailwind CSS entry point
- `data.json` — Structured dataset of recursive acronyms
