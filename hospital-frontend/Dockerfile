# frontend Dockerfile - build static site with Vite
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --silent
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
# expose default HTTP port
EXPOSE 80
CMD ["/bin/sh","-c","nginx -g 'daemon off;'"]
