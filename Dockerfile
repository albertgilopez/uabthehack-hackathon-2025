# syntax=docker/dockerfile:1
# Dockerfile for UAB THE HACK 2025 Vue Project
# Multi-stage build following best practices for Vue.js on Cloud Run

# Build stage
ARG NODE_VERSION=20-alpine
FROM node:${NODE_VERSION} AS builder

# Set working directory
WORKDIR /app

# Copy package files for better layer caching
COPY package*.json ./

# Install dependencies with cache mount for npm
# Note: We need all dependencies (including dev) for the build process
RUN --mount=type=cache,target=/root/.npm \
    npm ci

# Copy source files
COPY . .

# Build the Vue application with production optimizations
ENV NODE_ENV=production
RUN npm run build

# Production stage - Using unprivileged nginx for security
FROM nginxinc/nginx-unprivileged:alpine AS production

# Run as non-root nginx user (best practice)
USER nginx

# Copy custom nginx configuration
COPY --chown=nginx:nginx nginx.conf /etc/nginx/nginx.conf

# Copy built files from builder stage with proper ownership
COPY --from=builder --chown=nginx:nginx /app/dist /usr/share/nginx/html

# Health check for Cloud Run
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD [ "sh", "-c", "curl -f http://localhost:8080/ || exit 1" ]

# Expose port 8080 (Cloud Run requirement)
EXPOSE 8080

# Use proper entrypoint and command separation
ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]