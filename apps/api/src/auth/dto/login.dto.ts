import { Transform } from 'class-transformer';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'maya@example.com' })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : (value as unknown),
  )
  @IsEmail({}, { message: 'Please enter a valid email address.' })
  @MaxLength(200, { message: 'That email address is too long.' })
  email!: string;

  @ApiProperty({ example: 'a friendly pass phrase' })
  @IsString({ message: 'Please enter your password.' })
  @MinLength(1, { message: 'Please enter your password.' })
  @MaxLength(128, { message: 'That password is too long.' })
  password!: string;
}
