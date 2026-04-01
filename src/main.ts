import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  // Конфигурируем документацию — заголовок, описание, версия
  const config = new DocumentBuilder()
    .setTitle('Docflow API')
    .setDescription('API документация для docflow-nest')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  // SwaggerModule читает все контроллеры и генерирует документ
  const document = SwaggerModule.createDocument(app, config);

  // Документация будет доступна по адресу /api
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap().catch(console.error);
