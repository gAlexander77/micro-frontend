# Micro Frontend PoC

A proof of concept demonstrating a **micro frontend architecture** using **Turborepo** as the monorepo orchestrator and **Next.js Multi-Zones** as the shell pattern. Five independent micro frontends — each built with a different framework — are composed under a single entry point.

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Available Scripts](#available-scripts)
- [Applications](#applications)
  - [Shell](#shell-nextjs--port-3000)
  - [Next.js App](#nextjs-app--port-3001)
  - [React App](#react-app--port-3002)
  - [Svelte App](#sveltekit-app--port-3003)
  - [Vue App](#vue-app--port-3004)
  - [Angular App](#angular-app--port-3005)
- [Shared Package](#shared-package)
- [How Routing Works](#how-routing-works)
  - [Next.js Multi-Zones](#nextjs-multi-zones)
  - [Reverse Proxy Rewrites](#reverse-proxy-rewrites)
  - [Base Path Configuration](#base-path-configuration)
- [Adding a New Micro Frontend](#adding-a-new-micro-frontend)
- [Production Considerations](#production-considerations)
- [Troubleshooting](#troubleshooting)

---

## Architecture Overview

```
                         ┌─────────────────────┐
                         │   Browser Request    │
                         │  http://localhost:3000│
                         └──────────┬───────────┘
                                    │
                         ┌──────────▼───────────┐
                         │       Shell          │
                         │   (Next.js :3000)    │
                         │                      │
                         │  - Navigation bar    │
                         │  - Home page         │
                         │  - Rewrite rules     │
                         └──────────┬───────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
     ┌────────▼────────┐  ┌────────▼────────┐  ┌────────▼────────┐
     │ beforeFiles      │  │ fallback         │  │ fallback         │
     │ rewrites         │  │ rewrites         │  │ rewrites         │
     └────────┬────────┘  └────────┬────────┘  └────────┬────────┘
              │                     │                     │
    ┌─────────▼──────────┐         │                     │
    │  Next.js App       │         │                     │
    │  /nextapp → :3001  │         │                     │
    │  (Multi-Zone)      │         │                     │
    └────────────────────┘         │                     │
                          ┌────────┴────────────────────────┐
                          │         Vite / Angular          │
                          │         Dev Servers             │
                          ├────────────────────────────────┤
                          │  React    /reactapp  → :3002   │
                          │  Svelte   /svelteapp → :3003   │
                          │  Vue      /vueapp    → :3004   │
                          │  Angular  /angularapp→ :3005   │
                          └────────────────────────────────┘
```

The shell acts as a **reverse proxy** in development. All user traffic enters through `localhost:3000`. The shell inspects the URL path and forwards requests to the appropriate micro frontend's dev server. Each micro frontend is a fully independent application with its own framework, build system, and runtime.

Navigation between micro frontends triggers a **full-page browser navigation** (not SPA client-side routing). This is by design — each app owns its own JavaScript bundle and application state.

---

## Project Structure

```
micro-frontend/
├── apps/
│   ├── shell/              # Next.js orchestrator shell (port 3000)
│   │   ├── src/app/
│   │   │   ├── layout.tsx  # Root layout with navigation bar
│   │   │   └── page.tsx    # Home page with framework cards
│   │   └── next.config.ts  # Rewrite rules for all micro frontends
│   │
│   ├── next-app/           # Next.js micro frontend (port 3001)
│   │   ├── src/app/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   └── next.config.ts  # basePath + assetPrefix config
│   │
│   ├── react-app/          # React + Vite micro frontend (port 3002)
│   │   ├── src/
│   │   │   ├── main.tsx
│   │   │   └── App.tsx
│   │   ├── index.html
│   │   └── vite.config.ts  # base: "/reactapp/"
│   │
│   ├── svelte-app/         # SvelteKit micro frontend (port 3003)
│   │   ├── src/
│   │   │   ├── app.html
│   │   │   └── routes/
│   │   │       └── +page.svelte
│   │   ├── svelte.config.js # paths.base: "/svelteapp"
│   │   └── vite.config.ts
│   │
│   ├── vue-app/            # Vue + Vite micro frontend (port 3004)
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   └── App.vue
│   │   ├── index.html
│   │   └── vite.config.ts  # base: "/vueapp/"
│   │
│   └── angular-app/        # Angular micro frontend (port 3005)
│       ├── src/
│       │   ├── main.ts
│       │   └── app/
│       │       ├── app.ts
│       │       └── app.html
│       └── angular.json    # baseHref: "/angularapp/"
│
├── packages/
│   └── shared/             # Shared constants and types
│       └── src/
│           └── index.ts    # App registry, colors, types
│
├── turbo.json              # Turborepo task configuration
├── pnpm-workspace.yaml     # pnpm workspace definition
├── package.json            # Root scripts
└── README.md
```

---

## Prerequisites

| Tool   | Minimum Version | Check Command    |
|--------|-----------------|------------------|
| Node.js| 18.x or later   | `node -v`        |
| pnpm   | 9.x or later    | `pnpm -v`        |

If you don't have pnpm installed:

```bash
npm install -g pnpm
```

Or use Corepack (bundled with Node.js 16.9+):

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

---

## Quick Start

```bash
# 1. Clone the repository
git clone <repository-url>
cd micro-frontend

# 2. Install all dependencies
pnpm install

# 3. Start the entire application
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You will see the shell home page with cards linking to each micro frontend.

That's it. The single `pnpm dev` command starts all six dev servers in parallel via Turborepo.

---

## Available Scripts

All scripts are run from the **repository root**.

| Command         | Description                                                  |
|-----------------|--------------------------------------------------------------|
| `pnpm dev`      | Start all 6 dev servers in parallel (shell + 5 micro frontends) |
| `pnpm build`    | Build all apps for production                                |
| `pnpm lint`     | Run linters across all apps                                  |
| `pnpm clean`    | Remove build artifacts from all apps                         |

### Running a single app

To start only one app (useful for focused development), use pnpm's filter:

```bash
# Start only the shell
pnpm --filter @micro-frontend/shell dev

# Start only the React micro frontend
pnpm --filter @micro-frontend/react-app dev

# Start the shell and next-app together
pnpm --filter @micro-frontend/shell --filter @micro-frontend/next-app dev
```

Note: When running a single micro frontend in isolation, access it directly on its own port (e.g., `localhost:3002/reactapp/` for React). Routing through the shell requires the shell to be running too.

---

## Applications

### Shell (Next.js) — Port 3000

The shell is the **entry point** for the entire application. It provides:

- A **navigation bar** with links to all micro frontends
- A **home page** with styled cards for each framework
- **Rewrite rules** in `next.config.ts` that proxy requests to the micro frontend dev servers

The shell uses plain `<a>` tags (not Next.js `<Link>`) for navigation. This is intentional — navigating to a different zone or proxied app requires a full-page navigation. `<Link>` would attempt client-side routing which does not work across zone boundaries.

**URL:** [http://localhost:3000](http://localhost:3000)

---

### Next.js App — Port 3001

A standalone Next.js application integrated via the **Multi-Zones** pattern.

- `basePath: "/nextapp"` — all routes live under `/nextapp`
- `assetPrefix: "/nextapp"` — static assets (JS, CSS) load from `/nextapp/_next/...`

The shell forwards `/nextapp/**` requests to this app using `beforeFiles` rewrites. This is the native Next.js approach for composing multiple Next.js applications.

**URL via shell:** [http://localhost:3000/nextapp](http://localhost:3000/nextapp)
**Direct URL:** [http://localhost:3001/nextapp](http://localhost:3001/nextapp)

**Config file:** `apps/next-app/next.config.ts`

```typescript
const nextConfig: NextConfig = {
  basePath: "/nextapp",
  assetPrefix: "/nextapp",
};
```

---

### React App — Port 3002

A client-side React application built with **Vite**.

- `base: "/reactapp/"` in Vite config ensures all asset URLs are prefixed correctly

**URL via shell:** [http://localhost:3000/reactapp](http://localhost:3000/reactapp)
**Direct URL:** [http://localhost:3002/reactapp/](http://localhost:3002/reactapp/)

**Config file:** `apps/react-app/vite.config.ts`

```typescript
export default defineConfig({
  plugins: [react()],
  base: "/reactapp/",
  server: { port: 3002, strictPort: true },
});
```

---

### SvelteKit App — Port 3003

A SvelteKit application using the auto adapter.

- `paths.base: "/svelteapp"` in SvelteKit config prefixes all routes and assets

**URL via shell:** [http://localhost:3000/svelteapp](http://localhost:3000/svelteapp)
**Direct URL:** [http://localhost:3003/svelteapp](http://localhost:3003/svelteapp)

**Config file:** `apps/svelte-app/svelte.config.js`

```javascript
const config = {
  kit: {
    adapter: adapter(),
    paths: { base: "/svelteapp" },
  },
};
```

---

### Vue App — Port 3004

A Vue 3 application built with **Vite**.

- `base: "/vueapp/"` in Vite config ensures correct asset resolution

**URL via shell:** [http://localhost:3000/vueapp](http://localhost:3000/vueapp)
**Direct URL:** [http://localhost:3004/vueapp/](http://localhost:3004/vueapp/)

**Config file:** `apps/vue-app/vite.config.ts`

```typescript
export default defineConfig({
  plugins: [vue()],
  base: "/vueapp/",
  server: { port: 3004, strictPort: true },
});
```

---

### Angular App — Port 3005

An Angular application (v21) using the Angular CLI and `@angular/build`.

- `baseHref: "/angularapp/"` in `angular.json` prefixes all asset paths

**URL via shell:** [http://localhost:3000/angularapp](http://localhost:3000/angularapp)
**Direct URL:** [http://localhost:3005/angularapp](http://localhost:3005/angularapp)

**Config file:** `apps/angular-app/angular.json` (in `architect.build.options`)

```json
{
  "baseHref": "/angularapp/"
}
```

---

## Shared Package

The `@micro-frontend/shared` package (`packages/shared/`) provides shared constants consumed by any app in the monorepo.

### Exports

| Export    | Type                     | Description                          |
|-----------|--------------------------|--------------------------------------|
| `APP_NAME`| `string`                 | Application title: `"Micro Frontend PoC"` |
| `APPS`    | `readonly AppInfo[]`     | Registry of all micro frontends with name, path, and framework |
| `COLORS`  | `Record<string, string>` | Framework brand colors for UI styling |
| `AppInfo` | `type`                   | TypeScript type for an app entry     |

### Usage

```typescript
import { APPS, COLORS, APP_NAME } from "@micro-frontend/shared";
```

This package has **no build step** — it exports raw TypeScript files. Every consuming app already has TypeScript compilation in its bundler, so a separate build step is unnecessary.

---

## How Routing Works

### Next.js Multi-Zones

The Next.js app (`next-app`) is integrated using the **Multi-Zones** pattern. This is Next.js's native approach for composing multiple Next.js applications under one domain:

1. The child app sets `basePath: "/nextapp"` and `assetPrefix: "/nextapp"` in its `next.config.ts`
2. The shell rewrites `/nextapp/**` requests to the child app's server (`localhost:3001`)
3. Next.js handles the zone merging — the child app's pages, API routes, and static assets all resolve correctly

The rewrite is placed in `beforeFiles` so it takes priority over the shell's own filesystem routes.

### Reverse Proxy Rewrites

Non-Next.js apps (React, Svelte, Vue, Angular) cannot use Multi-Zones directly. Instead, the shell's `next.config.ts` uses `rewrites()` in the `fallback` section to proxy requests:

```
Browser → localhost:3000/reactapp → rewrite → localhost:3002/reactapp/
Browser → localhost:3000/svelteapp → rewrite → localhost:3003/svelteapp
Browser → localhost:3000/vueapp → rewrite → localhost:3004/vueapp/
Browser → localhost:3000/angularapp → rewrite → localhost:3005/angularapp/
```

`fallback` rewrites only trigger after the shell confirms it has no matching page at that path — this prevents accidental collisions.

### Base Path Configuration

Every micro frontend must know its own base path so it generates correct asset URLs. Without this, CSS and JavaScript files would 404 when accessed through the shell's proxy.

| Framework  | Config Property          | Value             |
|------------|--------------------------|-------------------|
| Next.js    | `basePath` + `assetPrefix` | `"/nextapp"`     |
| React/Vite | `base`                   | `"/reactapp/"`   |
| SvelteKit  | `paths.base`             | `"/svelteapp"`   |
| Vue/Vite   | `base`                   | `"/vueapp/"`     |
| Angular    | `baseHref`               | `"/angularapp/"` |

---

## Adding a New Micro Frontend

To add a new micro frontend (e.g., a Remix app on port 3006):

### 1. Create the app

```bash
mkdir apps/remix-app
cd apps/remix-app
# Initialize your framework of choice
```

Ensure the `package.json` has a `dev` script and a `name` prefixed with `@micro-frontend/`:

```json
{
  "name": "@micro-frontend/remix-app",
  "scripts": {
    "dev": "remix dev --port 3006"
  }
}
```

### 2. Set the base path

Configure the framework to serve under `/remixapp` (the exact config property varies by framework).

### 3. Add rewrite rules to the shell

In `apps/shell/next.config.ts`, add entries to the `fallback` array:

```typescript
{
  source: "/remixapp",
  destination: "http://localhost:3006/remixapp",
},
{
  source: "/remixapp/:path*",
  destination: "http://localhost:3006/remixapp/:path*",
},
```

### 4. Register in the shared package

Add the app to the `APPS` array in `packages/shared/src/index.ts`:

```typescript
{ name: "Remix App", path: "/remixapp", framework: "Remix" },
```

And add a color entry to `COLORS`:

```typescript
Remix: "#000000",
```

### 5. Run

```bash
pnpm install
pnpm dev
```

Turborepo automatically picks up the new app since `pnpm-workspace.yaml` includes `apps/*`.

---

## Production Considerations

This PoC uses `rewrites()` as a reverse proxy which works well for development but is **not recommended for production**. In production:

### Use an edge router or reverse proxy

Replace the Next.js rewrite-based proxying with a dedicated routing layer:

- **Nginx / Caddy** — configure `location` blocks per path prefix
- **Vercel** — use `vercel.json` rewrites with each app deployed independently
- **Cloudflare Workers / AWS CloudFront** — route by path prefix at the edge
- **Kubernetes Ingress** — path-based routing to different services

### Example Nginx configuration

```nginx
server {
    listen 80;

    location / {
        proxy_pass http://shell:3000;
    }

    location /nextapp/ {
        proxy_pass http://next-app:3001;
    }

    location /reactapp/ {
        proxy_pass http://react-app:3002;
    }

    location /svelteapp/ {
        proxy_pass http://svelte-app:3003;
    }

    location /vueapp/ {
        proxy_pass http://vue-app:3004;
    }

    location /angularapp/ {
        proxy_pass http://angular-app:3005;
    }
}
```

### Independent deployments

Each micro frontend should be deployable independently. The monorepo structure with Turborepo supports this — you can build and deploy a single app without rebuilding the others:

```bash
pnpm --filter @micro-frontend/react-app build
```

### Shared state

This PoC does not implement cross-app state sharing. For production, consider:

- **URL parameters / query strings** for simple data passing
- **Browser storage** (localStorage, sessionStorage) for shared state
- **Custom events** (`window.postMessage`, `CustomEvent`) for inter-app communication
- **A shared auth layer** (cookies, JWT tokens) for authentication state

---

## Troubleshooting

### Port already in use

If you see `Error: Port XXXX is already in use`, kill the process occupying that port:

```bash
# macOS / Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Or kill all dev servers at once:

```bash
# macOS / Linux
for port in 3000 3001 3002 3003 3004 3005; do
  lsof -ti:$port | xargs kill -9 2>/dev/null
done

# Windows (PowerShell)
3000..3005 | ForEach-Object {
  $connections = Get-NetTCPConnection -LocalPort $_ -ErrorAction SilentlyContinue
  $connections | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
}
```

### HMR (Hot Module Replacement) not working

When accessing micro frontends through the shell proxy (`localhost:3000/reactapp`), HMR WebSocket connections may not be proxied. Two options:

1. **Open the app directly** on its own port for development (e.g., `localhost:3002/reactapp/`) — HMR will work normally
2. **Configure HMR port/host** in the Vite config if you need HMR through the proxy:

```typescript
server: {
  port: 3002,
  strictPort: true,
  hmr: {
    port: 3002, // Direct WebSocket connection to dev server
  },
}
```

### Svelte app returns blank page through shell

SvelteKit may redirect from `/svelteapp` to `/svelteapp/` (with trailing slash). The rewrite rules handle both patterns. If you still see issues, check the browser's Network tab for redirect chains.

### Angular dev server slow to start

Angular's build system compiles the full application on startup. The first load takes longer than Vite-based apps. Subsequent reloads are fast due to incremental compilation.

### TypeScript errors in shared package

The shared package exports raw `.ts` files without a build step. If your IDE shows errors, ensure the consuming app's `tsconfig.json` can resolve the shared package. The workspace protocol (`workspace:*`) in `package.json` handles module resolution automatically.

### pnpm install fails

Ensure you're using a compatible pnpm version. The project specifies `"packageManager": "pnpm@10.6.5"` in the root `package.json`. Use Corepack to match:

```bash
corepack enable
corepack install
```

---

## Tech Stack

| Layer           | Technology                              |
|-----------------|-----------------------------------------|
| Monorepo        | Turborepo + pnpm workspaces             |
| Shell           | Next.js 15 (App Router)                 |
| Micro Frontend 1| Next.js 15 (Multi-Zones)                |
| Micro Frontend 2| React 19 + Vite 6                       |
| Micro Frontend 3| SvelteKit 2 + Svelte 5                  |
| Micro Frontend 4| Vue 3 + Vite 6                          |
| Micro Frontend 5| Angular 21                              |
| Shared Package  | TypeScript (no build step)              |
