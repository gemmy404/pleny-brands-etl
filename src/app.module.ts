import {Module} from '@nestjs/common';
import {BrandsModule} from './brands/brands.module';
import {ConfigModule, ConfigService} from "@nestjs/config";
import {MongooseModule} from "@nestjs/mongoose";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        MongooseModule.forRootAsync({
            useFactory: (configService: ConfigService) => ({
                uri: configService.getOrThrow('MONGODB_URI')
            }),
            inject: [ConfigService]
        }),
        BrandsModule,
    ],
})
export class AppModule {
}
