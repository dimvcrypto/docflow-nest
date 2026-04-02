# Docflow API

REST API for document management with user authentication and background processing.

## Tech Stack

- **NestJS** / **TypeScript**
- **PostgreSQL** + **Prisma ORM**
- **Redis** — caching + queue storage
- **Bull Queue** — background job processing
- **WebSockets** — real-time communication
- **JWT** + **Passport** — authentication
- **Docker** — infrastructure
- **GitHub Actions** — CI

## Features

- JWT authentication (register, login, protected routes)
- Rate limiting — 10 req/min per IP
- Redis caching for high-load endpoints
- Background processing via Bull Queue
- Real-time WebSocket communication
- Auto-generated Swagger docs at `/api`

## Quick Start
```bash
docker-compose up -d
npm install
npx prisma generate
npx prisma migrate deploy
npm run start:dev
```

## Environment Variables
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/docflow_nest
JWT_SECRET=your-secret-key
```