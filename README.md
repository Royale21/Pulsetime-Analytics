# Pulseboard — Real-time Analytics Dashboard

Modular Next.js 15 (App Router) + React 19 + TypeScript (strict) + Zustand
+ Tailwind CSS v4 scaffold for a data-heavy dashboard.

## Folder tree

```text
.
├── package.json / tsconfig.json / next.config.ts / eslint.config.mjs
├── postcss.config.mjs / .env.example / .gitignore / README.md
└── src/
    ├── app/
    │   ├── layout.tsx  page.tsx  globals.css
    │   ├── error.tsx  global-error.tsx  not-found.tsx  loading.tsx
    │   ├── (dashboard)/
    │   │   ├── layout.tsx
    │   │   ├── dashboard/{page,loading,error}.tsx
    │   │   ├── analytics/page.tsx  realtime/page.tsx
    │   │   ├── audience/page.tsx   settings/{page,RangeSwitcher}.tsx
    ├── api/health/route.ts            (under app/)
    ├── components/
    │   ├── ui/          Button, Card, Skeleton, Spinner   (presentational only)
    │   ├── layout/      AppShell, Sidebar, Topbar
    │   ├── charts/      TrafficChart (heavy), ChartFallback
    │   ├── dashboard/   KpiCard, RealtimeFeed, LazyTrafficChart (next/dynamic)
    │   ├── errors/      ErrorFallback
    │   └── providers/   AppProviders
    ├── hooks/           useDebounce, useMediaQuery, useAsync, useRealtimeSocket
    ├── stores/          ui, dashboard, realtime, auth      (Zustand)
    ├── services/        api-client, analytics, realtime, auth (framework-free)
    ├── lib/             env (zod-validated), utils, constants
    ├── types/           api, analytics
    └── middleware.ts
```

## Architecture rules (enforced by review + ESLint `no-restricted-imports`)

| Layer | May import | Must never |
|---|---|---|
| `components/ui` | `lib/utils`, React | stores, services, hooks |
| `components/*` (feature/layout) | ui, hooks, stores (read), types | services directly (go via hooks/stores) |
| `hooks` | stores, services, types | JSX, navigation side-effects in services |
| `stores` | services, types | JSX/components, `fetch` directly |
| `services` | `lib/env`, types | React, Zustand, next/navigation |
| `app` (routes) | everything | business logic inline — delegate to services/stores |

Data flow: **Server Component page → service → API** for initial load;
**Client Component → hook → store → service** for realtime/interactive state.

## Key decisions

- **TypeScript strict**: `strict`, `noUncheckedIndexedAccess`,
  `exactOptionalPropertyTypes`, `noImplicitOverride` in `tsconfig.json`.
- **Lazy loading**: App Router code-splits every route segment automatically;
  heavy charts are additionally wrapped in `next/dynamic` (`LazyTrafficChart`,
  `ssr: false`, skeleton fallback). Route `loading.tsx` gives instant shells.
- **Error boundaries**: `app/global-error.tsx` (root layout failure, renders
  its own `<html>`), `app/error.tsx` (segment), `(dashboard)/dashboard/error.tsx`,
  plus `app/not-found.tsx`. All share `components/errors/ErrorFallback`.
- **State**: Zustand stores are tiny, selector-scoped (`useUiStore(s => ...)`),
  no provider needed. Server state is fetched in Server Components, not stores.
- **Demo mode**: with no backend, `analyticsService` falls back to synthetic
  data and `realtime.service` emits synthetic points — the UI runs standalone.
  Point `NEXT_PUBLIC_API_URL` / `NEXT_PUBLIC_REALTIME_URL` (`.env.example`)
  at a real backend to go live.

## Run

Requires Node ≥ 20.9 (not installed in the scaffolding environment).

```bash
cp .env.example .env.local
npm install
npm run dev        # http://localhost:3000 → redirects to /dashboard
npm run typecheck  # tsc --noEmit
npm run lint
npm run build
```
