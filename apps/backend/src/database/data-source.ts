import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';

export const typeOrmOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: Number(process.env.POSTGRES_PORT) || 5432,
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
  synchronize: true, // For development only
  migrationsRun: false,
};

export const AppDataSource = new DataSource(typeOrmOptions);
