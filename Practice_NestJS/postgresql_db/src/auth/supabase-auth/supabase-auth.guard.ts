import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import * as jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private configService: ConfigService) { }

  canActivate(
    context: ExecutionContext,// tell current Requst Response Cycle
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer')) {
      throw new UnauthorizedException('Either token is invalid or no token is provided');
    }
    const token = authHeader.split(' ')[1];
    const jwtSecret = this.configService.get<string>('SUPABASE_JWT_SECRET');
    if (!jwtSecret) {
      throw new UnauthorizedException('JWT_SECRET_KEY not found!');
    }

    try {
      const decode = jwt.verify(token, jwtSecret);
      request['user'] = decode;
      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid Token!');
    }

  }
}

// Rate Limit :- Applying Limit on the number of requests :-
// like OTP verification,Password validation for Heavy requests, to enhance the App Performance otherwise App performance would be slow
