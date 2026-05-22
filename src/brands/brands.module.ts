import {Module} from '@nestjs/common';
import {BrandsService} from './brands.service';
import {MongooseModule} from "@nestjs/mongoose";
import {Brand, BrandSchema} from "./schemas/brands.schema";
import {TransformBrandsScript} from "./scripts/transform-brands.script";

@Module({
    imports: [
        MongooseModule.forFeature([
            {name: Brand.name, schema: BrandSchema}
        ]),
    ],
    providers: [BrandsService, TransformBrandsScript],
    exports: [TransformBrandsScript],
})
export class BrandsModule {
}
