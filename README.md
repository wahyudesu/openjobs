# openjobs

Job preview app: browse job listings and view the original webpage inside the app
using a self-hosted browser (Lightpanda CDP, with optional Steel / Cloudflare fallback),
cached in Redis.

## Features

- **TypeScript** - Type-safe codebase
- **TanStack Start** - SSR framework with TanStack Router
- **TailwindCSS + shadcn/ui** - UI lives in `src/components/ui`
- **Self-hosted browser rendering** - Lightpanda over CDP (no local Chromium needed)
- **Redis** - shared HTML cache and per-IP rate limiting
- **Docker Compose** - web + lightpanda + redis in one stack
- **Biome + Turborepo** - linting/formatting and monorepo tasks

## Getting Started (local dev)

```bash
pnpm install
cp .env.example .env
docker compose up -d lightpanda redis
pnpm dev
```

Open [http://localhost:3001](http://localhost:3001). Lightpanda is exposed on
`127.0.0.1:9222` and Redis on `127.0.0.1:6379` for local development.

## Self-hosting via Docker Compose

The compose stack runs:

- `web` - TanStack Start server on port `3001`
- `lightpanda` - headless browser CDP server (internal `ws://lightpanda:9222`)
- `redis` - cache + rate limit store (internal `redis://redis:6379`)

Start everything with default settings (no `.env` required):

```bash
docker compose up -d --build
```

Check logs / stop:

```bash
pnpm run docker:logs
pnpm run docker:down
```

### Configuration

Compose defaults already point `web` at the internal `lightpanda` and `redis`
services. To override values, copy `.env.example` to `.env` at the repo root
(or pass env vars on the command line), then re-run `docker compose up -d`.

| Variable                                         | Default (compose)      | Keterangan                               |
| ------------------------------------------------ | ---------------------- | ---------------------------------------- |
| `WEB_PORT`                                       | `3001`                 | Host port untuk web                      |
| `BROWSER_TYPE`                                   | `lightpanda`           | `lightpanda`, `steel`, atau `cloudflare` |
| `LIGHTPANDA_WS_ENDPOINT`                         | `ws://lightpanda:9222` | Endpoint CDP Lightpanda                  |
| `LIGHTPANDA_FALLBACK_WS_ENDPOINT`                | _(kosong)_             | Opsional, endpoint CDP cadangan          |
| `LIGHTPANDA_FALLBACK_AUTH`                       | _(kosong)_             | Authorization header untuk fallback      |
| `STEEL_API_URL` / `STEEL_WS_ENDPOINT`            | _(kosong)_             | Steel Browser self-hosted                |
| `STEEL_API_KEY`                                  | _(kosong)_             | API key Steel (opsional)                 |
| `CLOUDFLARE_ACCOUNT_ID` / `CLOUDFLARE_API_TOKEN` | _(kosong)_             | Cloudflare Browser Rendering             |
| `REDIS_URL`                                      | `redis://redis:6379`   | Redis untuk cache + rate limit           |
| `BROWSER_POOL_SIZE`                              | `4`                    | Max koneksi CDP per endpoint             |
| `BROWSER_MAX_QUEUE`                              | `12`                   | Antrean request per pool                 |
| `RATE_LIMIT_PER_MINUTE`                          | `120`                  | Rate limit preview/proxy per IP          |

Optional Steel profile:

```bash
docker compose --profile steel up -d --build
# lalu set BROWSER_TYPE=steel dan STEEL_API_URL=http://steel:3000 di root .env
```

Steel Browser runs one session at a time; connect via `STEEL_WS_ENDPOINT` or
let the app create sessions through `STEEL_API_URL`.

### Reverse proxy / HTTPS

The server honors `X-Forwarded-Proto` and `X-Forwarded-Host`, so it works behind
TLS-terminating reverse proxies (Dokploy, Coolify, Traefik, nginx). Point the
proxy at the published `WEB_PORT` (default `3001`).

## Environment & schema

Environment schema ada di `.env.schema`. Varlock
generates `src/env.ts` during installation. Run `pnpm run env:generate`
after changing a schema. Commit schemas, and keep secrets in ignored env files.

## UI customization

- Design tokens and global styles: `src/styles/globals.css`
- Shared primitives: `src/components/ui/*`
- shadcn aliases/config: `components.json`

Add more shadcn blocks:

```bash
npx shadcn@latest add accordion dialog popover sheet table
```

## Git hooks and formatting

Run checks: `pnpm run check`

## Project structure

```
openjobs/
├── src/                 # Fullstack app (React + TanStack Start)
├── public/
├── scripts/
├── Dockerfile
├── cloudflare.config.ts
├── docker-compose.yml
├── vite.config.ts
└── package.json
```

## Available scripts

- `pnpm run dev`: Start web app in development mode
- `pnpm run build`: Build app (Node/nitro untuk Docker)
- `pnpm run check-types`: Check TypeScript types
- `pnpm run check`: Run Biome formatting and linting
- `pnpm run docker:build`: Build the Docker Compose images
- `pnpm run docker:up`: Build and start the Docker Compose stack
- `pnpm run docker:logs`: Tail logs from the Docker Compose stack
- `pnpm run docker:down`: Stop the Docker Compose stack

## Cloudflare deployment (optional)

The Cloudflare Vite plugin is opt-in. Build with `DEPLOY_TARGET=cloudflare` to
enable it; otherwise builds target the Node server used by Docker.

```bash
pnpm run build:cw   # build worker ke .cloudflare/output
pnpm run deploy:cw  # build + cf deploy --prebuilt
```

Di Workers Builds, set build command `pnpm run build:cw` dan deploy command
`pnpm exec cf deploy --prebuilt`. Worker config ada di
`cloudflare.config.ts` (butuh `nodejs_compat`); env/secrets di-set di
dashboard Cloudflare atau via `cf deploy --secrets-file`.
