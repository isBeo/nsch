// src/features/auth/auth.service.ts

import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AuthRepository } from './auth.repository';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';

export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
}

/**
 * CONCEPT: Service Layer
 * The service contains ALL business logic. It:
 * - Calls the repository to get data
 * - Applies rules (e.g., "don't allow duplicate emails")
 * - Calls other services if needed
 * - Emits events for side effects
 *
 * It knows NOTHING about HTTP — no req, no res. This makes it
 * testable in isolation and reusable from other contexts.
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async register(dto: RegisterDto) {
    // Check if email already exists
    const existing = await this.authRepository.findByEmail(dto.email);
    if (existing) {
      // 409 Conflict — not 400. The request was valid, the state conflicts.
      throw new ConflictException('A user with this email already exists');
    }

    /**
     * CONCEPT: bcrypt salting and hashing
     * saltRounds = 12 means bcrypt runs 2^12 = 4096 iterations.
     * Higher = more secure but slower. 10-12 is the production standard.
     * Never use MD5 or SHA1 for passwords — they are not designed for this.
     */
    const passwordHash = await bcrypt.hash(dto.password, 12);

    const user = await this.authRepository.create({
      email: dto.email,
      passwordHash,
      firstName: dto.firstName,
      lastName: dto.lastName,
      role: dto.role,
      school: { connect: { id: dto.schoolId } },
    });

    // Emit an event — listeners can send welcome emails, audit logs, etc.
    // The auth service doesn't need to know HOW they respond.
    this.eventEmitter.emit('user.registered', { userId: user.id });

    // Never return the passwordHash to the client
    const { passwordHash: _, ...safeUser } = user;
    return safeUser;
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.authRepository.findByEmail(dto.email);

    /**
     * SECURITY: Always run bcrypt.compare even if the user doesn't exist.
     * This prevents "timing attacks" where an attacker can tell if an email
     * is registered by measuring how fast the server responds.
     */
    const DUMMY_HASH = '$2a$12$dummyhashtopreventtimingattacks1234567890';
    const isValid = user
      ? await bcrypt.compare(dto.password, user.passwordHash)
      : await bcrypt.compare(dto.password, DUMMY_HASH);

    if (!user || !isValid) {
      // Same message for both "user not found" and "wrong password"
      // This prevents user enumeration attacks
      throw new UnauthorizedException('Invalid email or password');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Your account has been deactivated');
    }

    /**
     * CONCEPT: JWT Payload
     * The payload is encoded (not encrypted) in the token.
     * Anyone can decode it — NEVER put sensitive data (passwords, PII) here.
     * The signature verifies it hasn't been tampered with.
     */
    const payload = {
      sub: user.id, // "sub" is the JWT standard for "subject" (the user)
      email: user.email,
      role: user.role,
      schoolId: user.schoolId,
    };

    const accessToken = this.jwtService.sign(payload);

    this.eventEmitter.emit('user.loggedIn', { userId: user.id });

    const { passwordHash: _, ...safeUser } = user;
    return {
      accessToken,
      user: safeUser,
    };
  }

  async getProfile(userId: string) {
    return this.authRepository.findById(userId);
  }
}
