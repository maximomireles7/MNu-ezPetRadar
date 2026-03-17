import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateLostPets1772836000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "lost_pets" (
        "id" SERIAL PRIMARY KEY,
        "name" varchar NOT NULL,
        "species" varchar NOT NULL,
        "breed" varchar NOT NULL,
        "color" varchar NOT NULL,
        "size" varchar NOT NULL,
        "description" text,
        "photo_url" varchar,
        "owner_name" varchar NOT NULL,
        "owner_email" varchar NOT NULL,
        "owner_phone" varchar NOT NULL,
        "location" geometry(Point,4326) NOT NULL,
        "address" varchar NOT NULL,
        "lost_date" timestamp NOT NULL,
        "is_active" boolean DEFAULT true,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now()
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "lost_pets"`);
  }
}
