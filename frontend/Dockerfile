# The frontend's recipe: Node.js runs Vite's development server
FROM node:24-slim

WORKDIR /app

# Install the packages first, so Docker can reuse this layer when only the code changes
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# --host 0.0.0.0 lets the browser on the Mac reach Vite inside the container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
