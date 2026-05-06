// src/prisma/prisma.module.ts

import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * CONCEPT: @Global()
 * This makes PrismaService available in EVERY module without importing
 * PrismaModule in each one. The database is truly a global concern.
 */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Other modules can inject it
})
export class PrismaModule {}
