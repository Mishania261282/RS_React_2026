# Decision log — Weather Dashboard (Task 1)

# Changelog

## 2026-12-16 — Project Setup & State Management Decision

### Architectural Decisions

- **State management (`useReducer` vs `useState`)**: Chose `useReducer` to manage the list of saved locations and their individual loading/error states (`idle`, `loading`, `success`, `error`). Unlike multiple `useState` hooks, a reducer centralizes state transitions (`ADD_LOCATION`, `REMOVE_LOCATION`, `FETCH_START`, `FETCH_SUCCESS`, `FETCH_ERROR`), avoids complex nested array updates during individual refetching, and makes state logic easy to cover with unit tests.
- **Weather API**: Selected Open-Meteo API (Geocoding + Forecast endpoints) since it requires no API key, supports both `metric` and `imperial` units, and works reliably without exposing secrets in the repository.

### Completed

- Set up local environment (Node.js v26, pnpm) and verified dev server on `functional-components_mishania261282` branch.
