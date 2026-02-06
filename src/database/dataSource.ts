import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { ConfigService } from '@nestjs/config';
/*
This section is for configuring migrations  
All configurations are set in the .env file.
*/
config();
const configService = new ConfigService();

export default new DataSource({
  type: 'postgres',
  username: configService.get('DB_USER'),
  password: configService.get('DB_PASS'),
  database: configService.get('DB_NAME'),
  port: configService.get('DB_PORT'),
  host: configService.get('DB_HOST'),
  // ssl: true,
  synchronize: false,
  logging: true,
  entities: ['src/database/entities/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
});
