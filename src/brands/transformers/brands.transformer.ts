const hasText = (value: unknown): value is string => {
    return typeof value === 'string' && value.trim().length > 0;
};

type RawBrandDocument = Record<string, any>;

export const transformBrand = (
    rawBrand: RawBrandDocument
) => {

    const yearFounded: number =
        Number(rawBrand.yearFounded) ||
        Number(rawBrand.yearCreated) ||
        Number(rawBrand.yearsFounded) ||
        1600;

    const numberOfLocations: number =
        Number(rawBrand.numberOfLocations) || 1;

    let bn: string | undefined;
    if (rawBrand.brand && hasText(rawBrand.brand)) {
        bn = rawBrand.brand;
    } else if (rawBrand.brand && typeof rawBrand.brand === 'object') {
        const name: string = (rawBrand.brand as { name: string }).name;
        bn = hasText(name) ? name : undefined;
    } else if (rawBrand.brandName && hasText(rawBrand.brandName)) {
        bn = rawBrand.brandName;
    }

    const brandName: string = bn || 'Unknown Brand Name';

    let hq: string | undefined;
    if (hasText(rawBrand.headquarters)) {
        hq = rawBrand.headquarters;
    } else if (hasText(rawBrand.hqAddress)) {
        hq = rawBrand.hqAddress;
    }

    const headquarters: string = hq || 'Unknown Headquarters';

    return {
        brandName,
        yearFounded,
        headquarters,
        numberOfLocations,
    };
};