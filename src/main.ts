import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import * as expressLayouts from 'express-ejs-layouts';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
  );

  // Static files
  app.useStaticAssets(join(__dirname, '..', 'public'));

  // Views folder
  app.setBaseViewsDir(join(__dirname, '..', 'views'));

  // View engine
  app.setViewEngine('ejs');

  // Enable layouts
  app.use(expressLayouts);
  app.set('layout', 'layouts/layout'); // default layout file

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
