import { Transform } from 'class-transformer';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

const trim = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

export class RegisterDto {
  @ApiProperty({ example: 'Maya Kim', minLength: 2, maxLength: 60 })
  @Transform(trim)
  @IsString({ message: 'Please enter your name.' })
  @MinLength(2, { message: 'Your name needs at least 2 characters.' })
  @MaxLength(60, { message: 'Your name can be up to 60 characters.' })
  name!: string;

  @ApiProperty({ example: 'maya@example.com' })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : (value as unknown),
  )
  @IsEmail({}, { message: 'Please enter a valid email address.' })
  @MaxLength(200, { message: 'That email address is too long.' })
  email!: string;

  @ApiProperty({ example: 'a friendly pass phrase', minLength: 8, maxLength: 128 })
  @IsString({ message: 'Please choose a password.' })
  @MinLength(8, { message: 'Your password needs at least 8 characters.' })
  @MaxLength(128, { message: 'Your password can be up to 128 characters.' })
  password!: string;
}
