import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { AdminsModule } from './admins/admins.module';
import { ReadersModule } from './readers/readers.module';
import { ConfigModule } from '@nestjs/config';
import config from './config';
import * as Joi from 'joi';

@Module({
  imports: [DatabaseModule, AuthModule, ReadersModule, BooksModule, AdminsModule,
     ConfigModule.forRoot({
      envFilePath: '.env',
      load: [config],
      isGlobal: true,
      validationSchema: Joi.object({
        DB_HOST: Joi.string().hostname().required() ?? 'http://localhost/',
        DB_PORT: Joi.number().port(),
        DB_USER: Joi.string().required(),
        DB_PASS: Joi.string().required(),
        DB_NAME: Joi.string().required(),
        PORT: Joi.number().port() ?? 3000,
        JWT_KEY: Joi.string().required(),
      }),
    }),

  ],
})
export class AppModule {}
