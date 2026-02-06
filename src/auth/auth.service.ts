import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Admins } from '../database/entities/admins.entity';
import { jwtPayload } from './models/jwt-generate.model';
import { AdminsService } from 'src/admins/admins.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: AdminsService,
    private jwtService: JwtService,
  ) {}
  async validateUser(email: string, password: string) {
    const user = await this.userService.findOneByEmail(email);
    if (user) {
    console.log(user)
      const isValid = await bcrypt.compare(password, user.password);
      if (isValid) {
        return user;
      }
    }
    return null;
  }
  generateJwt(user: Admins) {
    const payload: jwtPayload = { role: user.role, sub: user.id };
    console.log(payload)
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}