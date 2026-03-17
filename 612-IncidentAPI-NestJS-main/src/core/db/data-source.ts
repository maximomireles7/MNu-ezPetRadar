import { envs } from "src/config/envs";
import { FoundPet } from "src/pets/found-pets/found-pets.entity";
import { LostPet } from "src/pets/lost-pets/lost-pets.entity";
import { DataSource, DataSourceOptions } from "typeorm";

export const dataSourceOptions: DataSourceOptions = {
  type: "postgres",
  host: envs.DB_HOST,
  port: envs.DB_PORT,
  username: envs.DB_USER,
  password: envs.DB_PASSWORD,
  database: envs.DB_NAME,

  entities: [FoundPet, LostPet],

  synchronize: false,

  migrations: ["dist/core/db/migrations/*"],
};

export const dataSource = new DataSource(dataSourceOptions);