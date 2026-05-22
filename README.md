# Pleny Brands ETL

A TypeScript-based ETL (Extract, Transform, Load) project built with NestJS, MongoDB, and Mongoose for transforming malformed brand documents, validating data consistency, seeding additional test data, and exporting the final collection.

---

# Overview

This project was developed as part of the Pleny Software and Data Engineer technical assessment.

The project performs the following operations:

1. Imports malformed brand documents into MongoDB
2. Transforms and normalizes invalid data
3. Validates transformed documents against the provided Mongoose schema
4. Updates the same documents in-place while preserving original ObjectIds
5. Seeds additional valid test data using Faker.js
6. Exports the final brands collection as JSON

---

## Original Dataset

The original malformed dataset provided for the assessment can be found here:

[Original brands.json Dataset](https://drive.google.com/file/d/1oDlGSGe05R-nyoRPlElENCCB4UpqnWF2/view?usp=sharing&utm_source=chatgpt.com)

This dataset was imported into MongoDB before applying the transformation and seeding pipeline.

---

# Tech Stack

* NestJS
* TypeScript
* MongoDB
* Mongoose
* Faker.js

---

# Features

## Data Transformation

The transformation pipeline handles:

* Incorrect field names
* Invalid data types
* Missing required fields
* Invalid numeric values
* Nested field extraction
* Default fallback values
* Schema validation using Mongoose

### Examples

| Invalid Input  | Transformed Output     |
| -------------- | ---------------------- |
| `yearCreated`  | `yearFounded`          |
| `yearsFounded` | `yearFounded`          |
| `hqAddress`    | `headquarters`         |
| `"1970"`       | `1970`                 |
| `"invalid"`    | fallback minimum value |
| `brand.name`   | `brandName`            |

---

# Validation Strategy

The project validates transformed documents using Mongoose schema validation before persistence.

```ts
const validatedBrand = new this.brandModel(transformedBrand);

await validatedBrand.validate();
```

---

# Database Update Strategy

The project uses:

* Mongoose for validation
* Native MongoDB collection operations for bulk updates and migration consistency

```ts
this.brandModel.collection.bulkWrite(...)
```

This approach ensures:

* Efficient bulk updates
* In-place document transformation
* Preservation of original ObjectIds
* Removal of invalid legacy fields

---

# Seed Data Generation

The project generates 10 additional valid brand documents using Faker.js with multiple business scenarios, including:

* Historic brands
* Large enterprise chains
* Modern startups
* Regional businesses
* Mid-size enterprises

Seed data cases are documented in:

```txt
seed-data-cases.xlsx
```

---

# Project Structure

```txt
.
├── src/
│   ├── brands/
│   │   ├── schemas/
│   │   ├── scripts/
│   │   ├── transformers/
│   │   ├── brands.module.ts
│   │   └── brands.service.ts
│   │
│   ├── app.module.ts
│   └── main.ts
│
├── .env
├── .gitignore
├── pleny.brands.json
├── seed-data-cases.xlsx
├── README.md
├── package.json
├── tsconfig.json
└── nest-cli.json
```

---

# Setup Instructions

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Environment Variables

Create a `.env` file in the project root and add the following variables:

```env
MONGO_INITDB_ROOT_USERNAME=your_username
MONGO_INITDB_ROOT_PASSWORD=your_password
MONGODB_URI=mongodb://your_username:your_password@localhost:27017/pleny?authSource=admin
```

If you are using a local MongoDB instance without authentication:

```env
MONGODB_URI=mongodb://localhost:27017/pleny
```

---

## 3. Start MongoDB

Ensure MongoDB is running locally.

Example connection:

```txt
mongodb://localhost:27017/pleny
```

---

## 4. Import the Original Dataset

Import the provided `brands.json` file into MongoDB.

Collection name:

```txt
brands
```

---

## 5. Run the ETL Pipeline

```bash
npm run start:dev
```

This will:

* Transform malformed documents
* Validate transformed data
* Update documents in-place
* Seed 10 additional valid brands

---

# Exported Files

## Final Exported Collection

```txt
pleny.brands.json
```

Contains:

* 10 transformed documents
* 10 newly seeded documents

---

## Seed Data Documentation

```txt
seed-data-cases.xlsx
```

Documents the generated seed data scenarios and business case diversity.

---
