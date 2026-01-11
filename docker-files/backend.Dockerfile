FROM node:20-alpine

WORKDIR /app
RUN apk add --no-cache openssl

# Copy package.json from parent directory context
COPY package*.json ./

# Look for specific prisma schema location or handle it after copy
RUN npm install

# Copy source code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

EXPOSE 5000

CMD ["node", "server.js"]
