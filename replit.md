# VA Gourmet Ordering App

## Overview
VA Gourmet is a food ordering system for the VA Gourmet dining service at Perry Point VA Medical Center. This repository contains:
- **Backend**: NestJS API with Prisma ORM and PostgreSQL
- **Web App**: Browser-based frontend for ordering food
- **Mobile**: React Native app (requires native mobile build tools, cannot run in Replit)

## Current State
The NestJS backend and web app are fully configured and running in Replit. The database is seeded with menu items including breakfast, lunch/dinner, beverages, and desserts.

## Features
- Browse menu items by category
- Add items to cart with customization options
- Real-time carbohydrate tracking with color-coded indicators (green/yellow/red)
- Place orders with order confirmation

## Project Structure

```
backend/           - NestJS API server
├── prisma/        - Prisma schema and migrations
├── src/           - Source code
│   ├── modules/   - Feature modules (auth, menu, orders, etc.)
│   ├── common/    - Shared utilities and filters
│   └── config/    - Configuration
└── package.json

mobile/            - React Native app (not runnable in Replit)
```

## API Endpoints

- `GET /api` - API info and health check
- `GET /api/health` - Health check
- `POST /api/auth/register` - Register a patient
- `POST /api/auth/login` - Patient login
- `GET /api/menu` - Get all menu items
- `GET /api/menu/category/:category` - Get items by category
- `GET /api/menu/search` - Search menu items
- `GET /api/menu/:id` - Get single menu item
- `POST /api/orders` - Create an order
- `GET /api/orders` - Get orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status

## Environment Variables

The following environment variables are configured:
- `DATABASE_URL` - PostgreSQL connection string (auto-configured)
- `JWT_SECRET` - Secret for JWT tokens (should be set for production)

## Development

The backend runs on port 5000 with the command:
```bash
cd backend && npm run start:dev
```

## Recent Changes

- **December 8, 2025**: Initial setup in Replit
  - Configured NestJS backend to run on port 5000
  - Set up PostgreSQL database with Prisma
  - Enabled CORS for all origins (Replit proxy support)
  - Downgraded Prisma from v7 to v6 for compatibility

## User Preferences

- Using NestJS with Prisma ORM
- PostgreSQL for database
- TypeScript throughout
