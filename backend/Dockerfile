# Use a lightweight official Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy dependency manifests
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy application source files
COPY src/ ./src/

# Expose server port
EXPOSE 5000

# Set environment to production
ENV NODE_ENV=production

# Run server script
CMD ["node", "src/server.js"]
