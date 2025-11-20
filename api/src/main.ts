import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));

  app.enableCors({
    origin: process.env.FRONTEND_BASE_URL,
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('Medical Management Dashboard API')
    .setDescription('API for managing patients and tasks')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 4001);
  console.log(`API is running on http://localhost:${process.env.PORT ?? 4001}`);
  console.log(
    `Swagger UI available at http://localhost:${process.env.PORT ?? 4001}/api`,
  );
}
bootstrap();
