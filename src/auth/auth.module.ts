import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import config from '../config';
import { ConfigType } from '@nestjs/config';
import { JwtStrageyPassport } from './strategies/jwt.strategy';
import { AdminsModule } from 'src/admins/admins.module';
import { AdminsService } from 'src/admins/admins.service';
import { LocalStrageyPassport } from './strategies/local.strategy';

@Module({
  imports: [
    AdminsModule,
    PassportModule,
    JwtModule.registerAsync({
      useFactory: (configService: ConfigType<typeof config>) => {
        return {
          secret: configService.jwtKey,
          signOptions: {expiresIn: '2h'}
        };
      },
      inject: [config.KEY],
    }),
  ],
  providers: [AuthService,JwtStrageyPassport,AdminsService,LocalStrageyPassport],
  controllers: [AuthController],
})
export class AuthModule {}