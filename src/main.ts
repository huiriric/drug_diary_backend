import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ScheduleService } from './schedule/schedule.service';
import { sendFirebaseMessages } from './schedule/firebaseMessage';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const config = new DocumentBuilder()
    .setTitle('HADHR(헤링스부작용보고서)')
    .setDescription('HADHR BACK-END API 문서')
    .setVersion('0.0.1')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  await app.listen(3800);

  sendFirebaseMessages();
}
bootstrap();
