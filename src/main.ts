// src/main.ts

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global prefix — all routes become /api/v1/...
  app.setGlobalPrefix('api/v1');

  // CORS — allow requests from the Next.js frontend
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  /**
   * CONCEPT: Global ValidationPipe
   * Applied to EVERY request. When a DTO has class-validator decorators,
   * this pipe automatically validates incoming data.
   * - whitelist: strips fields not in the DTO (security)
   * - forbidNonWhitelisted: throws if extra fields are sent
   * - transform: converts "true" string to boolean, "1" to number, etc.
   */
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  /**
   * CONCEPT: Swagger / OpenAPI
   * This reads all your @ApiTags, @ApiOperation, @ApiProperty decorators
   * and generates a complete API specification.
   * Visit http://localhost:3001/api/docs to see the interactive UI.
   *
   * You can also export the JSON spec for tools like Postman, Insomnia,
   * or to generate a TypeScript client for the frontend automatically.
   */
  const swaggerConfig = new DocumentBuilder()
    .setTitle('School Result SaaS API')
    .setDescription('Complete API for Nigerian school result management')
    .setVersion('1.0')
    .addBearerAuth() // Adds the "Authorize" button in the UI
    .addTag('auth', 'Authentication endpoints')
    .addTag('school', 'School setup')
    .addTag('students', 'Student management')
    .addTag('results', 'Score entry and computation')
    .addTag('report-card', 'PDF report card generation')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`🚀 API running at: http://localhost:${port}/api/v1`);
  console.log(`📚 API docs at:   http://localhost:${port}/api/docs`);
}

bootstrap()
  .then(() => console.log('server is running'))
  .catch((err) => console.error(err));
