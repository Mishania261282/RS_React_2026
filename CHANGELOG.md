# Decision log — GitHub Explorer (Task 4)

## 2026-12-29 — Query library

- **Did:** Зафиксирован выбор библиотеки запросов; подготовлено подключение RTK Query к Redux store.
- **Options considered:** RTK Query (Redux Toolkit) vs TanStack Query (Zustand). Критерии: связка со store, идентичность кэша, управление свежестью, инвалидация, тестирование. Чтение: `docs/queries.md` (_Theory_, _Questions to weigh_).
- **Decision & justification:** RTK Query (в паре с Redux Toolkit из Task 3; все API-вызовы только через createApi).
- **Concepts explained:** Server state (данные GitHub) хранится в кэше RTK Query внутри Redux store отдельно от client state (строка поиска, страница, UI-флаги).
- **TODO:** Клиентский state для поиска и пагинации (slice или локальный state компонентов) — решить на шаге Feature 3.

## 2026-12-29 — Cache TTL через переменную окружения

- **Did:** `keepUnusedDataFor` настраивается из `import.meta.env.VITE_CACHE_TTL_SECONDS` (по умолчанию 60 секунд); переменная типизирована в `src/vite-env.d.ts` и добавлена в `.env.example`.
- **Options considered:** Жёстко заданное время хранения кэша vs настраиваемое через env (`VITE_*`); `keepUnusedDataFor` вместе с дефолтным `refetchOnMountOrArgChange: false` для переиспользования кэша при возврате. Критерии: поведение Feature 7 (возврат на загруженную страницу без лишнего запроса), валидация значения env. Чтение: `docs/queries.md` (_Additional Resources → RTK Query Cache Behavior_), документация Vite env variables.
- **Decision & justification:** Cache TTL через переменную окружения VITE_CACHE_TTL_SECONDS (по умолчанию 60 секунд) в keepUnusedDataFor.
- **Concepts explained:** `keepUnusedDataFor` в RTK Query — время в секундах, которое неиспользуемая запись кэша живёт после отписки последнего подписчика (таймер очистки, а не прямой аналог `staleTime`); повторный запрос при монтировании регулируется `refetchOnMountOrArgChange` (по умолчанию `false`, т.е. возврат в пределах TTL отдаёт кэш без сетевого запроса).
- **TODO:** Проверить таймер и отсутствие повторного запроса в unit-тестах и E2E на шагах Feature 7–8.

## 2026-12-29 — Invalidation approach для manual refresh

- **Did:** Объявлены `tagTypes` и `providesTags` в `createApi`; для инвалидации используется `api.util.invalidateTags`.
- **Options considered:** `refetch` текущей подписки (хук `refetch()`) vs инвалидация по тегам `invalidateTags` vs `resetApiState`. Критерии: что именно должно обновиться при refresh (один активный запрос или все связанные закешированные записи) и что произойдёт с подписанными/неактивными записями. Чтение: `docs/TASK.md` (FAQ «Invalidate vs refetch?»), `docs/queries.md` (RTK Query cache behavior / invalidation).
- **Decision & justification:** Manual refresh через tagTypes / providesTags и invalidateTags, чтобы сбрасывать кэш и перезапрашивать актуальные данные.
- **Concepts explained:** В RTK Query `dispatch(api.util.invalidateTags(tags))` помечает совпадающие кэш-записи недействительными: активные запросы (с подписчиками) перезапрашиваются автоматически, а неактивные перезапрашиваются при следующей подписке. Это отличается и от `refetch()` одной конкретной подписки, и от `resetApiState()`, который очищает весь кэш сразу.
- **TODO:** Определить гранулярность тегов (общий тег vs тег с `id` записи) и подключить кнопку обновления на шаге Feature 6.

## 2026-12-29 — E2E scope & network stubbing (Playwright)

- **Did:** Зафиксирован объём E2E-сценариев и способ подмены сети (сами спеки будут написаны на шаге Feature 9).
- **Options considered:** Обращение к реальному GitHub REST API vs перехват запросов через Playwright `page.route`. Критерии: детерминированность в CI, лимит неаутентифицированного GitHub API (60 запросов/час), возможность проверить количество реальных сетевых запросов. Чтение: `docs/TASK.md` (Feature 9, Required theory), [Playwright Mock APIs](https://playwright.dev/docs/mock).
- **Decision & justification:** E2E scope (Playwright): поиск + пагинация, повторное открытие детальной карточки из кэша без лишнего запроса, ручное обновление и состояния загрузки/ошибки с подменой сети через page.route.
- **Concepts explained:** Через `page.route` можно не только вернуть детерминированный ответ/ошибку, но и считать число сетевых обращений (проверка «из кэша без лишнего запроса») и управлять задержкой ответа для проверки loading-состояния. E2E запускаются против собранного приложения (`pnpm build && pnpm preview`).
- **TODO:** Написать сами Playwright-спеки в `e2e/` на шаге Feature 9.
