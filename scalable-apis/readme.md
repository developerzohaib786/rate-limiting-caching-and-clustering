# Rate Limiting & Caching with Node.js

A Node.js application demonstrating rate limiting and Redis caching for building scalable backends.

## Features

- **Rate Limiting** - Prevents API abuse by limiting requests to 5 per minute per client using `express-rate-limit`
- **Redis Caching** - Caches API responses for faster subsequent requests
- **Redis-backed Rate Limiter** - Uses `rate-limit-redis` to persist rate limit data across server restarts

## Prerequisites

- Node.js (v18+)
- Redis server running locally on default port (6379)

## Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/developerzohaib786/rate-limiting-caching-and-clustering
cd rate-limiting-caching-and-clustering
npm install
```

## Usage

### Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm start
```

The server will start at http://localhost:3000

## API Endpoints

| Method | Endpoint        | Description                     |
| ------ | --------------- | ------------------------------- |
| GET    | `/`             | Health check                    |
| GET    | `/user/profile` | Returns cached user profile data |

## Rate Limiting

All endpoints are rate-limited to **5 requests per minute**. Exceeding this limit returns:

```json
"Too many requests, please try again later."
```

## Tech Stack

- Express.js 5
- TypeScript
- Redis
- express-rate-limit
- rate-limit-redis

