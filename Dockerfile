# =============================================================================
# AULEVORA — Academia Digital — Production Multi-Stage Dockerfile
# =============================================================================

# Stage 1: Install dependencies & build Vite frontend
FROM node:22-alpine AS builder

WORKDIR /app

ARG VITE_WHATSAPP_NUMBER=522204698077
ENV VITE_WHATSAPP_NUMBER=$VITE_WHATSAPP_NUMBER

COPY package.json ./
RUN npm install --legacy-peer-deps

COPY tsconfig.json vite.config.ts index.html firebase-applet-config.json ./
COPY public ./public
COPY src ./src
COPY server.ts ./server.ts

RUN npm run build

# Stage 2: Minimal non-root production runtime
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

# Copy runtime dependencies and compiled frontend
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/server.ts ./server.ts
COPY --from=builder --chown=node:node /app/firebase-applet-config.json ./firebase-applet-config.json
COPY --from=builder --chown=node:node /app/src/server ./src/server
COPY --from=builder --chown=node:node /app/src/config ./src/config
COPY --from=builder --chown=node:node /app/src/lib ./src/lib
COPY --from=builder --chown=node:node /app/src/data ./src/data
COPY --from=builder --chown=node:node /app/src/types ./src/types
COPY --from=builder --chown=node:node /app/src/utils ./src/utils

# Copy Academic Collection (read-only public docs + JSON schemas for all 13 courses)
COPY --chown=node:node docs/primera-coleccion ./docs/primera-coleccion

USER node

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 8080) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "node_modules/tsx/dist/cli.mjs", "server.ts"]
