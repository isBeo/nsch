// src/common/guards/roles.guard.ts

import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../decorators/roles.decorator';

/**
 * CONCEPT: RBAC (Role-Based Access Control)
 * The RolesGuard runs AFTER JwtAuthGuard has attached req.user.
 * It reads the @Roles() metadata from the route handler and checks
 * if the logged-in user's role is in the allowed list.
 *
 * CONCEPT: Reflector
 * The Reflector reads metadata set by decorators. When you write
 * @Roles(Role.ADMIN) on a controller method, the Reflector retrieves
 * that metadata here at runtime.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get the roles required by this route
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(), // Method-level decorator
      context.getClass(), // Class-level decorator
    ]);

    // If no @Roles() decorator, the route is accessible to any authenticated user
    if (!requiredRoles) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ user: { role: Role } }>();
    const user = request.user;
    return requiredRoles.some((role) => user.role === role);
  }
}
