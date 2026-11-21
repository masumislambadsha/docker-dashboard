FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --fetch-retries=6 --fetch-retry-mintimeout=15000 --fetch-timeout=120000
COPY . .
# The browser calls the backend directly, so this is baked in at build time.
ARG NEXT_PUBLIC_API_URL=http://localhost:5000
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
