FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY index.html imprint.html privacy.html vite.config.js ./
COPY src ./src
RUN npm run build

FROM nginx:stable-alpine
# the entrypoint of the image fills in OPERATOR_…
COPY docker/nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
