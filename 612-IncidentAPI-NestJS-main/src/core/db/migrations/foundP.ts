import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateFoundPets1772836100000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "found_pets" (
        "id" SERIAL PRIMARY KEY,
        "species" varchar NOT NULL,
        "breed" varchar,
        "color" varchar NOT NULL,
        "size" varchar NOT NULL,
        "description" text,
        "photo_url" varchar,
        "finder_name" varchar NOT NULL,
        "finder_email" varchar NOT NULL,
        "finder_phone" varchar NOT NULL,
        "location" geometry(Point,4326) NOT NULL,
        "address" varchar NOT NULL,
        "found_date" timestamp NOT NULL,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now()
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "found_pets"`);
  }
}
