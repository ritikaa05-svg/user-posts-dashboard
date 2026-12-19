# User Posts Dashboard

A Next.js dashboard for browsing users and their posts from JSONPlaceholder.

**Live site:** https://user-posts-dashboard-phi.vercel.app/

## Tech Stack

- Next.js 16 and React 19
- TypeScript
- Zod for form validation
- Tailwind CSS
- React hooks for component state (Zustand is not used)
- JSONPlaceholder API

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Features

- Fetch and display users with search by name or email
- Open a user profile to view posts
- Paginate posts
- Add posts with Zod validation
- Persist added posts in browser local storage
- Loading, error, empty, and invalid-user states
- Suspense-based dynamic route loading
