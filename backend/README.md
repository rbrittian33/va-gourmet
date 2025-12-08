# VA Gourmet API - Backend

NestJS API server for VA Gourmet Food Ordering Application.

## Setup

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma Client (requires PostgreSQL access)
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed database with menu data
npm run prisma:seed
```

## Development

```bash
# Start development server
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod
```

## Important Notes

### Prisma Client Generation

The Prisma Client requires downloading platform-specific binaries. If you encounter issues:

1. **403 Forbidden errors**: The build environment may block binary downloads
2. **Solution**: The code includes a fallback mock Prisma Client for development
3. **Production**: Ensure Prisma Client is properly generated before deployment

### Mock Database Mode

If Prisma Client cannot be generated, the application will use a mock database client that returns empty data. This allows the application to compile and run but won't persist any data.

To use the real database:
```bash
PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1 npx prisma generate
```

## API Endpoints

All endpoints are prefixed with `/api`

### Authentication
- `POST /api/auth/register` - Register new patient
- `POST /api/auth/login` - Login

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/category/:category` - Get items by category
- `GET /api/menu/search?q=query` - Search menu items
- `GET /api/menu/:id` - Get single item details

### Orders
- `GET /api/orders` - Get patient's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `PATCH /api/orders/:id/status` - Update order status

## Environment Variables

See `.env.example` for all configuration options.

## Error Handling

The API includes:
- Global exception filter for consistent error responses
- Comprehensive logging with Winston
- Validation pipes for all DTOs
- Try-catch blocks in all service methods

## Testing

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```
