// src/common/decorators/current-user.decorator.ts

import { Request } from 'express';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '@prisma/client';

interface RequestWithUser extends Request {
  user: User;
}

/**
 * CONCEPT: Parameter Decorator
 * Instead of writing `req.user` in every controller method,
 * this decorator lets you write @CurrentUser() as a parameter.
 * Clean, self-documenting, type-safe.
 *
 * Usage in controller:
 *   async getProfile(@CurrentUser() user: User) { ... }
 */
export const CurrentUser = createParamDecorator(
  (data: keyof User | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;
    // If a specific field is requested: @CurrentUser('id')
    return data ? user?.[data] : user;
  },
);
