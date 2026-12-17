import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  // Main Method of our Guard
  // firstly it is run by controller so to inform the controller whether the user is permitted to enter in this route or not
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();//Get the request
    // We are implementing guards via authentication.
    const authHeader = request.headers['authorization'];
    

    // return true;
    return authHeader === 'Bearer my-secret-token';//match the user's authorization value
  }     
}
