import { CanActivate, ExecutionContext, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import * as jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';



type AuthenticatedRequest = Request & {
  user?: string | jwt.JwtPayload;
};

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private configService: ConfigService) { }

  canActivate(
    context: ExecutionContext,// tell current Requst Response Cycle
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer')) {
      throw new UnauthorizedException('Either token is invalid or no token is provided');
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      throw new NotFoundException('JWT token is not found!')
    }

    const jwtSecret = this.configService.get<string>('SUPABASE_JWT_SECRET');
    if (!jwtSecret) {
      throw new UnauthorizedException('JWT_SECRET_KEY not found!');
    }

    try {
      const decode = jwt.verify(token, jwtSecret);
      // That line puts the verified JWT payload on the request so later code can read it as `request.user`.

      // The likely TypeScript error is that Express’s `Request` type doesn’t declare a `user` property. With `"strict": true` in `tsconfig.json`, TypeScript flags that assignment. Add a type declaration for `user` on Express’s `Request` interface, then write `request.user = decode`. If you share the exact compiler message, I can confirm that’s the error you’re seeing.



      //       If the error is TypeScript saying `Request` has no `user` property, type the request with that property:

      // ```ts
      // type AuthenticatedRequest = Request & {
      //   user?: string | jwt.JwtPayload;
      // };
      // ```

      // Then change the request line to:

      // ```ts
      // const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
      // ```

      // and replace the assignment with:

      // ```ts
      // request.user = decode;
      // ```

      // That tells TypeScript the verified JWT payload is stored on the request. In your `SupabaseAuthGuard`, keep the existing `Request` and `jsonwebtoken` imports.
      // request['user'] = decode;
      request.user = decode;
      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid Token provided!');
    }

  }
}

// Rate Limit :- Applying Limit on the number of requests :-
// like OTP verification,Password validation for Heavy requests, to enhance the App Performance otherwise App performance would be slow


// It looks like a JWT, but I can’t verify its signature from the token text alone. Its exp claim says it expired at about 10:13 AM PST on Dec 30, 2026, so it is expired now and should be rejected.

// Also, treat it as exposed: it contains an access token and user details. Sign out/revoke the session and get a fresh token.


// This PowerShell command converts two Unix timestamps to UTC and prints them as formatted strings:

// - `1798654379` → `2026-12-31 18:12:59 UTC`
// - `1798650779` → `2026-12-31 17:12:59 UTC`

// The second timestamp is exactly one hour earlier. The semicolon `;` executes both statements, displaying their results as two separate lines. The command does not run a program or make any changes.

// No. Its expiration time is about **10:17 AM PST on Dec 30, 2026**, so it’s expired now. I can’t verify the signature from the text alone, either.

// Get a fresh token from Supabase. Since you’ve shared this one, treat it as exposed and revoke the session if possible.