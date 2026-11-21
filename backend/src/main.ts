import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: process.env.CORS_ORIGIN ?? true });
  await app.listen(process.env.PORT ?? 5000);
  console.log(`Backend listening on port ${process.env.PORT ?? 5000}`);
}
await bootstrap();
