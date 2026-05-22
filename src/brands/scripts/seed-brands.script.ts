import {Injectable} from "@nestjs/common";
import {InjectModel} from "@nestjs/mongoose";
import {Brand} from "../schemas/brands.schema";
import {Model} from "mongoose";
import {faker} from '@faker-js/faker';

@Injectable()
export class SeedBrandsScript {

    constructor(@InjectModel(Brand.name) private readonly brandModel: Model<Brand>) {
    }

    async execute(): Promise<void> {
        const brands: Brand[] = [];

        for (let i = 0; i < 10; i++) {
            brands.push({
                brandName: faker.company.name(),
                yearFounded: faker.number.int({min: 1600, max: new Date().getFullYear()}),
                headquarters: faker.location.city(),
                numberOfLocations: faker.number.int({min: 1, max: 10000}),
            });
        }

        await this.brandModel.insertMany(brands);
        console.log(`${brands.length} Brands Seeded Successfully`);
    }

}