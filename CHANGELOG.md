# Decision log — Mini-shop (Task 3)

## 2026-12-23 — Architecture decisions (Task 3: Mini-shop)

### Decision 1: State management library

- **Choice:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`).
- **Why:** Structured slices, built-in Immer for immutable updates, Redux DevTools out of the box, and direct pairing with RTK Query in Task 4.
- **Trade-offs:** Slightly more initial boilerplate (`configureStore`, `createSlice`, `Provider`) compared to lighter hook-based stores.

### Decision 2: Context vs store boundary

- **Choice:** UI theme in React Context (`ThemeContext`); catalog and cart in Redux Toolkit store.
- **Why:** Theme changes rarely and applies globally, while React Context has no selector-based subscriptions. Keeping `products` and `cart` in Redux lets components subscribe only to the slice or item quantity they need.

### Decision 3: Store shape and derived values

- **Choice:** Two slices — `products` (`items`, `status`, `error`) from FakeStore API and `cart` (`itemsById: Record<number, { product: Product; quantity: number }>`) persisted to `localStorage` with a schema version and `try/catch` guard.
- **Why:** Keyed cart items prevent duplicates by structure and give `O(1)` updates; decrementing from `1` to `0` removes the item. Total count and total price are computed via `createSelector` (rounded in cents) instead of stored as duplicated state.

### Decision 4: E2E test strategy

- **Choice:** Playwright specs in `e2e/mini-shop.spec.ts` run against `pnpm build && pnpm preview` with FakeStore API stubbed via `page.route`.
- **Why:** Covers adding to cart, quantity changes, persistence across navigation/reload, and theme switching deterministically without depending on external API availability.

## 2026-12-25 — Core shop implementation and cart unit tests

- Added `ThemeContext` (`src/context/ThemeContext.tsx`) with `useTheme` guard, `data-theme` attribute updates in `useEffect`, memoized context value, and `localStorage` persistence, paired with `ThemeToggle` (`src/components/ThemeToggle.tsx`) and CSS theme variables (`src/index.css`).
- Kept cart state as a plain `items: CartItem[]` array (`src/types/shop.ts`, `src/store/cartSlice.ts`) instead of a keyed dictionary to keep reducer updates and code review straightforward.
- Persisted `items` directly to `localStorage` via `src/utils/cartStorage.ts` (with `try/catch` and `Array.isArray` check) triggered by `store.subscribe` in `src/store/index.ts`.
- Added FakeStore API fetching in `src/api/productsApi.ts` and async status tracking (`'not-loaded' | 'loading' | 'succeeded' | 'failed'`) in `src/store/productsSlice.ts`.
- Wired `ThemeProvider`, Redux `Provider`, and `BrowserRouter` in `src/main.tsx`, with routes and pages (`src/App.tsx`, `Layout`, `Header`, `CatalogPage`, `ProductCard`, and `CartPage`).
- Added unit tests for cart reducer actions and selectors (`selectCartCount`, `selectCartTotal`) in `src/store/cartSlice.test.ts` and updated the starter test in `src/App.test.tsx`.

## 2026-12-26 — Tests and Playwright E2E setup

- Added unit and component tests for `ThemeContext`, `productsSlice`, `CatalogPage`, and `CartPage` (Vitest + React Testing Library).
- Added Playwright E2E tests in `e2e/mini-shop.spec.ts` stubbing `https://fakestoreapi.com` via `page.route` to cover adding to cart, quantity updates, reload persistence, and theme toggling.
- Removed the starter `e2e/example.spec.ts` file and configured Playwright Chromium project to use `channel: 'chrome'` in `playwright.config.ts` so local runs use installed Google Chrome.
