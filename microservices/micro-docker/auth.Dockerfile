FROM node:20-alpine

WORKDIR /app
RUN apk add --no-cache openssl

# Copy package.json
COPY package*.json ./

RUN npm install

# Copy source code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

EXPOSE 5000

# The role is controlled by MICROSERVICE_ROLE env var
CMD ["node", "server.js"]
