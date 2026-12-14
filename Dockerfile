FROM node:20-alpine AS build

WORKDIR /app

COPY package.json tsconfig.json ./
RUN yarn install

COPY public ./public
COPY src ./src
RUN yarn build

FROM node:20-alpine

WORKDIR /app

COPY server ./server
COPY --from=build /app/build ./build

ENV HOST=0.0.0.0
ENV PORT=3000

EXPOSE 3000

CMD ["node", "server/index.js"]
