
FROM node:22-alpine as deps
WORKDIR /app
COPY apps/frontend/package.json ./
RUN npm install --omit=dev

FROM node:22-alpine as build
WORKDIR /app
COPY apps/frontend ./
RUN npm ci && npm run build

FROM node:22-alpine
WORKDIR /app
ENV PORT=8080
COPY --from=build /app .
EXPOSE 8080
CMD ["npm", "start"]
