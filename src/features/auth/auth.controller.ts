// src/features/auth/auth.controller.ts

import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { User } from '@prisma/client';

// auth.types.ts (or inside dto folder)

/**
 * CONCEPT: Controller
 * The controller's ONLY job is:
 * 1. Receive the HTTP request
 * 2. Extract and validate input (NestJS does this automatically with DTOs)
 * 3. Call the service
 * 4. Return the response
 *
 * NO business logic here. If you find yourself writing if/else in a
 * controller, that logic belongs in the service.
 *
 * CONCEPT: @ApiTags
 * Groups endpoints in the Swagger UI under the "auth" section.
 */
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new admin or teacher' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK) // POST defaults to 201 — login should return 200
  @ApiOperation({ summary: 'Login and receive a JWT access token' })
  async login(@Body() dto: LoginDto) {
    return await this.authService.login(dto);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard) // Protect this route — must have valid JWT
  @ApiBearerAuth() // Tell Swagger this needs the Authorization header
  @ApiOperation({ summary: 'Get the currently logged-in user' })
  getProfile(@CurrentUser() user: User) {
    return user;
  }
}
