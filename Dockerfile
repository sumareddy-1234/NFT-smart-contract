# Use a lightweight Node.js image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first for efficient caching
COPY package*.json ./

# Install dependencies (with legacy peer deps for compatibility)
RUN npm install --legacy-peer-deps

# Copy the rest of the project files
COPY . .

# Compile contracts
RUN npx hardhat compile

# Default command: run the test suite
CMD ["npx", "hardhat", "test"]
