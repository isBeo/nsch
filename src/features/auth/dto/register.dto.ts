// src/features/auth/dto/register.dto.ts

import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

/**
 * CONCEPT: DTOs (Data Transfer Objects)
 * A DTO defines the SHAPE of data coming into your API.
 * class-validator decorators validate the incoming JSON automatically.
 * If validation fails, NestJS returns a 400 Bad Request before your
 * service ever runs — clean separation of concerns.
 *
 * CONCEPT: ApiProperty
 * This generates Swagger documentation automatically.
 * When you visit /api/docs, you'll see every field described.
 */
export class RegisterDto {
  @ApiProperty({ example: 'admin@greenvalleyschool.ng' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email!: string;

  @ApiProperty({ example: 'SecurePass123!' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password!: string;

  @ApiProperty({ example: 'Chukwuemeka' })
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @ApiProperty({ example: 'Okonkwo' })
  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @ApiProperty({ enum: Role, example: Role.TEACHER })
  @IsEnum(Role)
  role!: Role;

  @ApiProperty({ example: 'uuid-of-the-school' })
  @IsString()
  @IsNotEmpty()
  schoolId!: string;
}
