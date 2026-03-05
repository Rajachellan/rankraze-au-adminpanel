FROM node:20-alpine

WORKDIR /app

# Copy both files (lock file included)
COPY package.json package-lock.json ./

# Install dependencies with legacy peer deps support
RUN npm install --legacy-peer-deps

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
