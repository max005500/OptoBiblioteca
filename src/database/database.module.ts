import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import config from '../config';
import { Books } from './entities/book.entity';
import { Readers } from './entities/reader.entity';
import { Admins } from './entities/admins.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigType<typeof config>) => {
        return {
          ...configService.database,
          type: 'postgres',
          synchronize: false,
          autoLoadEntities: true,
        };
      },
      inject: [config.KEY],
    }),
    TypeOrmModule.forFeature([
        Books,
        Readers,
        Admins
    ]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
