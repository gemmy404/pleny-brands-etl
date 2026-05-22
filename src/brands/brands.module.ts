import {Module} from '@nestjs/common';
import {BrandsService} from './brands.service';
import {MongooseModule} from "@nestjs/mongoose";
import {Brand, BrandSchema} from "./schemas/brands.schema";

@Module({
    imports: [
        MongooseModule.forFeature([
            {name: Brand.name, schema: BrandSchema}
        ]),
    ],
    providers: [BrandsService],
})
export class BrandsModule {
}
