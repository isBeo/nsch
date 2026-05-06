// src/features/auth/strategies/jwt.strategy.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthRepository } from '../../auth.repository';

type JwtPayload = {
  sub: string;
  email: string;
  role: string;
  schoolId: string;
};
/**
 * CONCEPT: Passport Strategy
 * Passport is a middleware ecosystem. A "strategy" defines HOW to
 * authenticate a request. The JWT strategy:
 * 1. Extracts the token from the Authorization header ("Bearer <token>")
 * 2. Verifies the signature using your secret key
 * 3. Decodes the payload
 * 4. Calls validate() with the decoded payload
 * 5. Whatever validate() returns is attached to req.user
 */

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private authRepository: AuthRepository) {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: JwtPayload) {
    // This runs AFTER the token signature is verified
    // We fetch fresh user data in case they were deactivated since token was issued
    const user = await this.authRepository.findById(payload.sub);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Token is no longer valid');
    }
    // This becomes req.user in every protected route
    return user;
  }
}
