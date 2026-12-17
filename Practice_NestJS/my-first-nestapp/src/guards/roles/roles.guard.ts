import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES_KEY } from './roles.decorator.js';
import { Role } from './roles.enums.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector){}//get the roles meta-data
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // fetch the roles from decorator through reflector
     const requiredRoles = this.reflector.getAllAndOverride<Role[]>(
      ROLES_KEY,[
        context.getHandler(),
        context.getClass()
      ]
     );

     if(!requiredRoles) return true;
     const request = context.switchToHttp().getRequest<{headers: Record<string, string>}>();
     const userRole = request.headers['x-user-role'] as Role;
     return requiredRoles.includes(userRole);
    return true;
  }
}
