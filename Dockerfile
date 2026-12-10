FROM node:20-alpine

WORKDIR /ap

COPY package.json tsconfig.json ./
RUN yarn install

COPY public ./public
COPY src ./src

ENV BROWSER=none
ENV HOST=0.0.0.0
ENV PORT=3000

EXPOSE 3000

CMD ["yarn", "start"]
