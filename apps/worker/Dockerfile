# syntax=docker/dockerfile:1.7
# BullMQ + Stagehand worker for ECS/Fargate.
# Prefer STAGEHAND_ENV=BROWSERBASE in AWS so Chromium need not ship in-image.
# Build from the monorepo root:
#   docker build -f apps/worker/Dockerfile -t ux-eval-worker .

FROM node:20-bookworm-slim AS deps
WORKDIR /app
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/
COPY apps/worker/package.json apps/worker/
COPY packages/database/package.json packages/database/
COPY packages/database/prisma packages/database/prisma
RUN npm ci

FROM node:20-bookworm-slim AS builder
WORKDIR /app
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json /app/package-lock.json ./
COPY apps/worker apps/worker
COPY packages/database packages/database
COPY tsconfig.base.json tsconfig.json ./
ENV DATABASE_URL="postgresql://build:build@127.0.0.1:5432/build?schema=public"
RUN npm run build -w @autonomous-ux/database \
  && npm run build -w @autonomous-ux/worker

FROM node:20-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs worker
COPY --from=builder --chown=worker:nodejs /app/package.json /app/package-lock.json ./
COPY --from=builder --chown=worker:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=worker:nodejs /app/apps/worker/package.json ./apps/worker/
COPY --from=builder --chown=worker:nodejs /app/apps/worker/dist ./apps/worker/dist
COPY --from=builder --chown=worker:nodejs /app/packages/database ./packages/database
USER worker
WORKDIR /app/apps/worker
CMD ["node", "dist/index.js"]
