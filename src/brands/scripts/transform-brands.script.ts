import {Injectable} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import {Model} from 'mongoose';
import {Brand} from '../schemas/brands.schema';
import {transformBrand} from '../transformers/brands.transformer';

@Injectable()
export class TransformBrandsScript {

    constructor(
        @InjectModel(Brand.name) private readonly brandModel: Model<Brand>,
    ) {
    }

    async execute(): Promise<void> {
        const rawBrands = await this.brandModel.collection.find().toArray();

        const bulkOperations: any[] = [];

        for (const rawBrand of rawBrands) {
            try {
                const transformedBrand = transformBrand(rawBrand);

                const validatedBrand = new this.brandModel(transformedBrand);
                await validatedBrand.validate();

                bulkOperations.push({
                    updateOne: {
                        filter: {
                            _id: rawBrand._id,
                        },
                        update: {
                            $set: {
                                ...transformedBrand,
                                // Preserve timestamps consistency with the schema configuration (timestamps: true)
                                // because they were imported directly into MongoDB before the transformation process
                                createdAt: rawBrand.createdAt as Date || new Date(),
                                updatedAt: new Date(),
                            },
                            $unset: {
                                yearCreated: '',
                                yearsFounded: '',
                                hqAddress: '',
                                brand: '',
                            },
                        },
                    },
                });

                console.log(`Validated Brand: ${rawBrand._id.toString()}`);
            } catch (error) {
                console.error(`Validation Failed: ${rawBrand._id.toString()} - ${error.message}`);
            }
        }

        if (bulkOperations.length > 0) {
            await this.brandModel.collection.bulkWrite(bulkOperations);

            console.log(`${bulkOperations.length} Brands Updated`);
        }

        console.log('Brands Transformation Completed');
    }
}