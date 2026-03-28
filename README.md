# PulseDesk News Aggregator

A responsive React + TypeScript news aggregator that fetches real-time headlines by category and keyword, provides detailed article views, and persists favorite articles using local storage.

## Features

- Real-time headline fetching from a public API (NewsAPI)
- Category sections for Technology, Business, and Sports
- Keyword search for articles
- Article details modal with title, image, description, and link to full source
- Favorites management with persistence in `localStorage`
- Robust loading and error states
- Responsive UI for desktop and mobile
- Zustand global state management
- Unit/component testing with Vitest + Testing Library

## Tech Stack

- React 19 + TypeScript
- Vite
- Zustand
- React Router
- Vitest + Testing Library

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

Then update `VITE_NEWS_API_KEY` in `.env`.

3. Run development server:

```bash
npm run dev
```

4. Open the app:

- `http://localhost:5173`

## Scripts

- `npm run dev`: start development server
- `npm run build`: create production build
- `npm run preview`: preview production build
- `npm run lint`: run ESLint
- `npm run test`: run unit/component tests
- `npm run test:coverage`: run tests with coverage report

## Project Structure

```text
src/
  components/
    ArticleCard.tsx
    ArticleDetailsModal.tsx
    CategorySection.tsx
    FavoritesPanel.tsx
    SearchBar.tsx
  constants/
    news.ts
  pages/
    FavoritesPage.tsx
    HomePage.tsx
  services/
    newsApi.ts
  store/
    newsStore.ts
  test/
    setup.ts
  types/
    news.ts
```

## Notes

- Without a valid `VITE_NEWS_API_KEY`, the app shows a clear error banner.
- Favorites are stored under `news-favorites-storage` in browser local storage.
- You can submit this repository URL as requested in the assignment guidelines.
# verlynkTask
