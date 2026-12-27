FROM node:24-slim AS builder
RUN npm install -g pnpm@12.26.0
WORKDIR /app

COPY . .
RUN --mount=type=cache,target=/pnpm-store pnpm install --frozen-lockfile --store-dir /pnpm-store

ENV NODE_ENV=production
RUN pnpm --filter web build

FROM node:24-slim AS runner
WORKDIR /app/apps/web
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3001

COPY --from=builder /app/apps/web/.output ./.output

EXPOSE 3001
USER node
CMD ["node", ".output/server/index.mjs"]
