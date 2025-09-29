FROM node:22

WORKDIR /app

# Copy package files
COPY package*.json ./

# Copy Prisma schema before install (Prisma needs it for client generation)
COPY prisma ./prisma/

# Install dependencies
RUN npm install

# Generate Prisma client
RUN npx prisma generate

# Copy source code
COPY . .

# Expose port
EXPOSE 8000

# Start the app
# CMD ["npm", "start"]
# CMD ["npm", "run","dev" ]

CMD ["npx", "nodemon", "src/index.js"]
