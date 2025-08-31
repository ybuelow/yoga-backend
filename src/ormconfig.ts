import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';

const entities = join(__dirname, '**', '*.entity.{ts,js}');

const config: TypeOrmModuleOptions = {
    type: 'sqlite',
    database: process.env.DB_NAME || 'yoga.sql',
    entities: [entities],
    migrations: [],
    retryDelay: 60000,
    retryAttempts: 10,
        synchronize: true

};

export default config;
