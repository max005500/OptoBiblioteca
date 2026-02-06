import { CanActivate, ExecutionContext, Injectable,UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { ROLES } from '../decorator/roles.decorator';
import { jwtPayload } from '../models/jwt-generate.model';
import { Role } from '../models/roles.model';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector){}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const roles  = this.reflector.get<Role[]>(ROLES,context.getHandler())
    const request = context.switchToHttp().getRequest();
    const user = request.user as jwtPayload
    const isAuth = roles.some((role) => role === user.role)
    if (!isAuth) {
      throw new UnauthorizedException('No tienes autorizacion para eso')
    }
    return isAuth;
  }
}
