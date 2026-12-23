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
