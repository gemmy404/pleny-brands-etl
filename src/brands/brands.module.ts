import {Module} from '@nestjs/common';
import {BrandsService} from './brands.service';
import {MongooseModule} from "@nestjs/mongoose";
import {Brand, BrandSchema} from "./schemas/brands.schema";
import {TransformBrandsScript} from "./scripts/transform-brands.script";
import {SeedBrandsScript} from "./scripts/seed-brands.script";

@Module({
    imports: [
        MongooseModule.forFeature([
            {name: Brand.name, schema: BrandSchema}
        ]),
    ],
    providers: [BrandsService, TransformBrandsScript, SeedBrandsScript],
    exports: [TransformBrandsScript, SeedBrandsScript],
})
export class BrandsModule {
}
