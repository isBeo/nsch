// src/common/decorators/roles.decorator.ts

import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';

/**
 * CONCEPT: Custom Decorator
 * @Roles(Role.ADMIN) attaches metadata to the route handler.
 * SetMetadata stores it under the 'roles' key.
 * The RolesGuard reads this metadata via Reflector.
 *
 * Usage:
 *   @Roles(Role.ADMIN)          // Only admins
 *   @Roles(Role.ADMIN, Role.TEACHER)  // Either role
 */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
