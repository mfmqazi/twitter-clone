# Twitter Clone

A Twitter clone built with Next.js, Prisma, SQLite, and Vanilla CSS.

## Features

- **UI**: Pixel-perfect Twitter clone UI using Vanilla CSS.
- **Database**: SQLite database with Prisma ORM.
- **Functionality**:
  - View feed of tweets.
  - Post new tweets.
  - Sidebar navigation.
  - Widgets section.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Initialize Database**:
    ```bash
    # Create the database and generate Prisma client
    npx prisma db push
    
    # Seed the database with initial data
    npx tsx prisma/seed.ts
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

- `src/app`: App Router pages and layouts.
- `src/components`: React components (Sidebar, Feed, Tweet, etc.).
- `src/lib`: Utility functions (Prisma singleton).
- `prisma`: Database schema and seed script.
