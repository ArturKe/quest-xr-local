# FROM pierrezemb/gostatic
# COPY . /srv/http/
# CMD ["-port","8080","-https-promote", "-enable-logging"]

# Use the official Node.js image
FROM node:18-slim

# Create and change to the app directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy the rest of the application code
COPY . .

# Expose the port the app runs on (standard is 8080 for Fly)
EXPOSE 8080

# Start the application
# Note: If your entry file is not 'index.js', change it below (e.g., server.js)
CMD [ "node", "index.js" ]

