FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

ARG API_HOST
ARG API_PORT
ARG API_BASE
#ARG API_PROTOCOL <-- Descomentar para HTTPS

ENV VITE_API_HOST=$API_HOST
ENV VITE_API_PORT=$API_PORT
ENV VITE_API_BASE=$API_BASE
#ENV VITE_API_PROTOCOL=$API_PROTOCOL <-- Descomentar para HTTPS

RUN npm run build

#ETAPA 2 - IMAGEN
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
#COPY ./nginx.conf /etc/nginx/nginx.conf <-- Descomentar para HTTPS
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]