import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';

config();

/**
 * Bootstrap
 */
async function bootstrap() {
    const port = '3007';
    const app = await NestFactory.create(AppModule);
    app.enableCors();
    // eslint-disable-next-line no-console
    console.log(`starting app on: ${port}`);

    await app.listen(parseInt(port, undefined));
}
bootstrap();
