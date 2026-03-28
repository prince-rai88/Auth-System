FROM node:20

WORKDIR /app

# Install dependencies first
COPY package.json package-lock.json /app/
RUN npm install

# Copy frontend code
COPY . /app

# Expose Vite dev server port
EXPOSE 5173

# Start frontend dev server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
