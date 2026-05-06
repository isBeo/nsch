// src/prisma/prisma.service.ts

import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

/**
 * CONCEPT: Injectable
 * @Injectable() marks this class as a "provider" — something NestJS can
 * manage and inject into other classes. You never call `new PrismaService()`
 * yourself. NestJS creates one instance and shares it everywhere.
 *
 * CONCEPT: OnModuleInit / OnModuleDestroy
 * These lifecycle hooks run when the NestJS module starts and stops.
 * We use them to connect/disconnect the database cleanly.
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    // Connect to PostgreSQL when the app starts
    await this.$connect();
  }

  async onModuleDestroy() {
    // Gracefully close the connection when the app shuts down
    // This prevents "too many connections" errors
    await this.$disconnect();
  }
}
