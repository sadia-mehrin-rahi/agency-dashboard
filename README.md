# Pixelnest — Agency Landing Page & Client Dashboard

A landing page for a digital agency, plus a client dashboard that pulls data from a REST API. Built to practice the kind of front-end work agencies do day to day: turning a design into responsive pages and building data-driven UI.

**Live:** https://agency-dashboard-pixelnest.vercel.app/

![Landing page](screenshots/landing.png)

## Features

**Landing page**
- Responsive layout with a mobile menu
- Services, testimonials and a contact form with basic validation
- Smooth scroll to sections from the navbar

**Client dashboard**
- Fetches clients from the [DummyJSON](https://dummyjson.com) API
- Search with a debounce, so it doesn't send a request on every keystroke
- Pagination (9 clients per page)
- Loading skeletons, error state with a retry button, and an empty state
- Save clients to favorites — they stay after a page refresh

**Both**
- Dark mode, saved between visits

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Zustand (with `persist` for localStorage)
- lucide-react for icons
- Deployed on Vercel

## Screenshots

| Dashboard | Dark mode | Mobile |
|---|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Dark mode](screenshots/dark.png) | ![Mobile](screenshots/mobile.png) |

## Some decisions I made

**Why Zustand instead of Redux?**
The shared state here is small — favorites and the theme. Zustand handles that with very little setup, and `persist` saves it to localStorage in one line.

**Favorites store the whole client, not just the ID**
If you favorite someone on page 1 and then go to page 3, an ID alone isn't enough to show them. Storing the full object means the favorites tab works instantly, with no extra API calls.

**Loading is derived, not stored**
Each request gets a key made from the search text, page and a retry counter. If the latest result doesn't match the current key, the page is still loading. This avoids calling `setState` at the start of `useEffect` and keeps loading and retry in sync.

**Ignoring stale responses**
If you type fast or switch pages quickly, an older request can finish after a newer one. Each effect has an `ignore` flag so old responses don't overwrite new data.

**Debounce as a custom hook**
`useDebounce` lives in its own file so it can be reused anywhere.

## Folder structure

```
src/
  app/
    page.tsx            → landing page
    dashboard/page.tsx  → client dashboard
  components/
    landing/            → Navbar, Hero, Services, Testimonials, Contact, Footer
    dashboard/          → ClientCard, SearchBar, Pagination
    ui/                 → ThemeToggle, Skeleton
  lib/                  → API helper, useDebounce
  store/                → Zustand store
  types/                → TypeScript types
```

## Performance

Lighthouse (mobile): Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100

![Lighthouse](screenshots/lighthouse.png)

## Running it locally

```bash
git clone https://github.com/sadia-mehrin-rahi/agency-dashboard.git
cd agency-dashboard
npm install
npm run dev
```

Then open http://localhost:3000

## What I'd add next

- Connect the contact form to an email service (like Resend)
- A client details page at `/dashboard/[id]`
- Fix the brief light flash when reloading in dark mode (inline script or `next-themes`)
- Unit tests for the store and the debounce hook