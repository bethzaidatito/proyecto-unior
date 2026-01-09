import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Seguridad básica
  app.use(helmet());

  // Habilitar CORS
  app.enableCors();

  // Prefijo global (ej: /api/v1/users)
  app.setGlobalPrefix('api/v1');

  // Validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // elimina propiedades no permitidas
      forbidNonWhitelisted: true, // lanza error si envían campos extras
      transform: true,            // transforma automáticamente tipos (string -> number)
    }),
  );

  const port = process.env.APP_PORT || 3000;
  await app.listen(port);

  console.log(`🚀 API running on http://localhost:${port}/api/v1`);
}
bootstrap();
