// import 'dotenv/config';
// import { registerAs } from '@nestjs/config';
// import { DataSource, DataSourceOptions } from 'typeorm';

// export function createDbOptions(): DataSourceOptions {
//   return {
//     type: 'postgres',
//     host: process.env.POSTGRES_HOST || 'localhost',
//     port: Number(process.env.POSTGRES_PORT) || 5432,
//     username: process.env.POSTGRES_USER,
//     password: process.env.POSTGRES_PASSWORD,
//     database: process.env.POSTGRES_DB,
//     entities: [__dirname + '/../**/*.entity{.ts,.js}'],
//     migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
//     synchronize: false,
//     migrationsRun: false,
//   };
// }

// export const databaseConfig = registerAs('database', () => createDbOptions());
// const AppDataSource = new DataSource(createDbOptions());
// export default AppDataSource;
