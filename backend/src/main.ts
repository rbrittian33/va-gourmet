import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get('PORT') || 3000;
  const corsOrigin = configService.get('CORS_ORIGIN')?.split(',') || ['http://localhost:19006'];

  // Enable CORS for mobile app
  app.enableCors({
    origin: corsOrigin,
    credentials: true,
  });

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter());

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global prefix for all routes
  app.setGlobalPrefix('api');

  await app.listen(port);
  console.log(`\n🚀 VA Gourmet API is running on: http://localhost:${port}/api`);
  console.log(`📱 Serving veterans with pride and style!`);
  console.log(`\n📊 API Documentation: http://localhost:${port}/api`);
  console.log(`🔗 CORS enabled for: ${corsOrigin.join(', ')}\n`);
}

bootstrap();
