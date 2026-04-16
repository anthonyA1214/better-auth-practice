import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';
import { AppModule } from 'src/app.module';

async function generateSwagger() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('My API')
    .setVersion('1.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);

  writeFileSync('./swagger.json', JSON.stringify(documentFactory(), null, 2));
  await app.close();

  console.log('Swagger JSON generated successfully!');
}

generateSwagger().catch((error) => {
  console.error('Error generating Swagger JSON:', error);
  process.exit(1);
});
