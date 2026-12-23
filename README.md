# Flashcards App

> 🚧 **In development.** This is the project I'm currently working on.

A web app for creating flashcards and organizing them by topic and deck.

I'm building it mainly to practice backend development with Node.js, Express and a non-relational database (MongoDB), and to work with React without Next.js.

## What works today

- Sign up and sign in with email and password.
- Create, edit and delete topics and decks.
- Separate data for each user: everyone sees only their own.
- Dashboard with the total number of topics, decks and cards.
- Responsive design for mobile and desktop.

## What's missing

- Creating cards from the interface (for now, this is only possible through the API).
- Viewing, editing and deleting cards.
- The page for each deck, where you'll study its cards.

## Tech stack

| Part | Technologies |
| --- | --- |
| Backend | Node.js, Express, TypeScript, Zod |
| Database | MongoDB with Mongoose |
| Authentication | Better Auth |
| Frontend | React, Vite, TypeScript, React Router, Tailwind CSS, shadcn |

## Running it locally

You need Node.js, pnpm and a MongoDB database.

1. Create the file `backend/.env`:

   ```env
   MONGODB_URI=your_connection_string
   BETTER_AUTH_SECRET=a_long_random_key
   BETTER_AUTH_URL=http://localhost:5173
   ```

2. Start the backend, which runs on port 8080:

   ```bash
   cd backend
   pnpm install
   pnpm dev
   ```

3. In another terminal, start the frontend:

   ```bash
   cd frontend
   pnpm install
   pnpm dev
   ```

4. Open `http://localhost:5173`.
