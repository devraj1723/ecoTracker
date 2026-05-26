# Stage 1: Build React App using Vite
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Set environment VITE_API_URL during compile time if needed (defaults to empty so it calls localhost/relative)
ENV VITE_API_URL=""

RUN npm run build

# Stage 2: Serve Static Assets using Nginx
FROM nginx:alpine

# Copy custom build assets from Stage 1 into Nginx default directory
COPY --from=build /app/dist /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

# Run Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
