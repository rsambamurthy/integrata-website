FROM oven/bun:1-alpine
WORKDIR /app
COPY . .
CMD ["bun","index.ts"]
