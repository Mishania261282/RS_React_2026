# Decision log — Character Catalog (Task 2)

# Changelog

## 2026-12-19 — Project Setup & Routing Architecture Decisions

### Architectural Decisions

- **Router Selection (`react-router`)**: Chose React Router over TanStack Router for its straightforward API (`useSearchParams`, `useParams`, `<Outlet />`), clear documentation, and smooth integration with future state management tools in the course.
- **Router Mode (Declarative Mode)**: Selected `<BrowserRouter>` with `<Routes>` and `<Route>` components so the route hierarchy is transparent and easy to read directly in JSX, paired with a class-based `ErrorBoundary` for render error protection.
- **URL Design (`/characters?page=1` and `/characters/:id?page=1`)**: Designed list pagination and search as query parameters (`?page=1&search=...`, always keeping `page` explicit in the URL) and item details as a nested child route (`:id`) rendered inside `<Outlet />` while preserving active query parameters.
- **API & State Architecture**: Chose the public Rick and Morty REST API (`rickandmortyapi.com`) with native pagination and name filtering; URL search params serve as the single source of truth for pagination and search queries, while local component state handles controlled input before submission.
- **E2E Testing Structure (`e2e/` inline specs)**: Opted for direct, readable Playwright test specs in `e2e/` over Page Object Model classes to keep the 4–5 core user flow tests concise and easy to maintain.

## 2026-12-20 — Implementation, Testing & Deployment

### Added

- Implemented `Layout` with active navigation (`NavLink`), `Light / Dark` theme switcher, and `ErrorBoundary`.
- Implemented `CharactersPage` with URL-synchronized pagination (`?page=1`), search query filtering (`&search=...`), and nested `<Outlet />` details view (`CharacterDetails` at `/characters/:id`).
- Added `AboutPage` and `NotFoundPage` (`*` fallback route).
- Added unit tests with Vitest and React Testing Library (>86% statement / >88% line coverage) with mocked network requests.
- Added Playwright E2E tests in `e2e/characters.spec.ts` covering navigation, pagination, search, details toggle, and 404 route.
- Added `public/_redirects` for SPA fallback routing on Netlify.
