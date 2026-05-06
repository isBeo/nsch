// src/features/auth/auth.repository.ts

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma/prisma.service';
import { User, Prisma } from '@prisma/client';

/**
 * CONCEPT: Repository Pattern
 * The repository's ONLY job is to talk to the database.
 * It knows nothing about business rules (e.g., "admins can't register
 * during lockout"). It just queries.
 *
 * WHY: If you ever switch from Prisma to another ORM, you only change
 * the repository — your service logic stays identical.
 */
@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return this.prisma.user.create({ data });
  }

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
      include: { school: true }, // Join the school data
    });
  }
}
