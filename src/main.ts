import {NestFactory} from '@nestjs/core';
import {AppModule} from './app.module';
import {TransformBrandsScript} from "./brands/scripts/transform-brands.script";
import {SeedBrandsScript} from "./brands/scripts/seed-brands.script";

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);

    // Run the transformation script
    const transformBrandsScript = app.get(TransformBrandsScript);
    await transformBrandsScript.execute();

    console.log("--------------------------------------------------------");

    // Run the seed script
    const seedBrandsScript = app.get(SeedBrandsScript);
    await seedBrandsScript.execute();

    await app.close();
}

bootstrap();
