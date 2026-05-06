// src/common/guards/jwt-auth.guard.ts

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * CONCEPT: AuthGuard
 * NestJS Passport ships a helper called AuthGuard() that wraps any
 * Passport strategy into a NestJS guard.
 *
 * AuthGuard('jwt') tells Passport: "use the strategy registered under
 * the name 'jwt'" — which is exactly what JwtStrategy registers itself
 * as via PassportStrategy(Strategy). The string 'jwt' is the default
 * name that passport-jwt uses.
 *
 * When this guard is applied to a route with @UseGuards(JwtAuthGuard):
 *  1. Passport extracts the Bearer token from the Authorization header
 *  2. It verifies the token signature using your JWT_SECRET
 *  3. It calls JwtStrategy.validate() with the decoded payload
 *  4. The return value of validate() is attached to req.user
 *  5. If ANY of those steps fail, Passport throws a 401 automatically
 *
 * WHY a dedicated class instead of using AuthGuard('jwt') inline?
 * - You can extend it later (e.g., add custom error messages)
 * - It is importable by name — cleaner and more readable in controllers
 * - You can swap the underlying strategy without touching every controller
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
