import { IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ChangePasswordDto {
  @ApiProperty({ example: 'a friendly pass phrase' })
  @IsString({ message: 'Please enter your current password.' })
  @MinLength(1, { message: 'Please enter your current password.' })
  @MaxLength(128, { message: 'That password is too long.' })
  currentPassword!: string;

  @ApiProperty({ example: 'a new friendly pass phrase', minLength: 8, maxLength: 128 })
  @IsString({ message: 'Please choose a new password.' })
  @MinLength(8, { message: 'Your new password needs at least 8 characters.' })
  @MaxLength(128, { message: 'Your new password can be up to 128 characters.' })
  newPassword!: string;
}
