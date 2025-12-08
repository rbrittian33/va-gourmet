export default () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  database: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/va_gourmet',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'change-me-in-production',
    expiresIn: process.env.JWT_EXPIRATION || '24h',
  },
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:19006'],
  },
  websocket: {
    port: parseInt(process.env.WEBSOCKET_PORT || '3001', 10),
  },
});
