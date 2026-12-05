
# Use lightweight Node.js 22 image
FROM node:22-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application source code
COPY src ./src

# Application listens on port 3000
EXPOSE 3000

# Start application
CMD ["npm", "start"]
