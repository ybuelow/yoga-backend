import { DataSource } from 'typeorm';

export const dataSource = new DataSource({
    type: 'sqlite',
    database: process.env.DB_NAME || 'yoga.sql',
    entities: [],
    migrations: ['src/migrations/*.ts'],
    synchronize: true
});
