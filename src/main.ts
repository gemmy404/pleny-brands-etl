import {NestFactory} from '@nestjs/core';
import {AppModule} from './app.module';
import {TransformBrandsScript} from "./brands/scripts/transform-brands.script";

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);

    const transformBrandsScript = app.get(TransformBrandsScript);

    await transformBrandsScript.execute();

    await app.close();
}

bootstrap();
