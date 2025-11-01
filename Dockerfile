# Step 1: Node.js
FROM node:22.17.1-alpine3.22 AS builder
RUN apk update && apk upgrade --no-cache
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install 
COPY . .
ARG VITE_APP_BACKEND_ADDRESS
ARG VITE_APP_BACKEND_ADDRESS=$VITE_APP_BACKEND_ADDRESS
RUN npm run build

# Step 2: Runtime stage using Nginx
FROM nginx:1.29.2-alpine3.22-slim AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]

