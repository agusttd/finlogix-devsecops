FROM node:20-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev && addgroup -S appgroup && adduser -S appuser -G appgroup
COPY server.js ./
USER appuser
EXPOSE 8080
CMD ["node", "server.js"]