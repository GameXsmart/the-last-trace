# For Fly.io, or any container host. There is nothing to build and nothing
# to install — the relay runs on Node's standard library alone.
FROM node:20-alpine

WORKDIR /app
COPY . .

ENV PORT=8080
EXPOSE 8080

# Run unprivileged; the image already provides the `node` user.
USER node

CMD ["node", "server/relay.js"]
