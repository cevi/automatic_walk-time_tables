# Build Stage
FROM node:26.15.1-alpine3.24

WORKDIR /app

COPY package*.json ./
RUN npm ci

CMD npm run docs:dev -- --host 0.0.0.0 /app/src