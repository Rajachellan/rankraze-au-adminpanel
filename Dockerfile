FROM node:20-alpine

WORKDIR /app

# Copy both files (lock file included)
COPY package.json package-lock.json ./

# Install exact versions from package-lock.json
RUN npm ci

# Copy rest of the code
COPY . .

# Pass build arguments for Next.js env variables
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Build Next.js app
RUN npm run build

# Expose Next.js default port
EXPOSE 3003

# Start Next.js
CMD ["npm", "start"]
