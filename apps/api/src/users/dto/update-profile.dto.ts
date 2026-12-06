import { AVATAR_TONES, type AvatarTone } from '@convox/shared';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, IsUrl, MaxLength, MinLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

const trim = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

const emptyToNull = ({ value }: { value: unknown }): unknown => {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export class UpdateProfileDto {
  @ApiPropertyOptional({ example: 'Maya Kim', minLength: 2, maxLength: 60 })
  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Please enter your name.' })
  @MinLength(2, { message: 'Your name needs at least 2 characters.' })
  @MaxLength(60, { message: 'Your name can be up to 60 characters.' })
  name?: string;

  @ApiPropertyOptional({ example: 'Product designer', maxLength: 90 })
  @IsOptional()
  @Transform(emptyToNull)
  @IsString({ message: 'Please use text for your headline.' })
  @MaxLength(90, { message: 'Your headline can be up to 90 characters.' })
  headline?: string | null;

  @ApiPropertyOptional({ example: 'I help teams turn big ideas into simple, friendly products.' })
  @IsOptional()
  @Transform(emptyToNull)
  @IsString({ message: 'Please use text for your bio.' })
  @MaxLength(280, { message: 'Your bio can be up to 280 characters.' })
  bio?: string | null;

  @ApiPropertyOptional({ example: 'Lisbon, Portugal', maxLength: 80 })
  @IsOptional()
  @Transform(emptyToNull)
  @IsString({ message: 'Please use text for your location.' })
  @MaxLength(80, { message: 'Your location can be up to 80 characters.' })
  location?: string | null;

  @ApiPropertyOptional({ example: 'https://example.com' })
  @IsOptional()
  @Transform(emptyToNull)
  @IsUrl(
    { require_protocol: true, protocols: ['http', 'https'] },
    { message: 'Please enter a full website address, starting with https://.' },
  )
  @MaxLength(200, { message: 'That website address is too long.' })
  website?: string | null;

  @ApiPropertyOptional({ enum: AVATAR_TONES, example: 'lilac' })
  @IsOptional()
  @IsIn(AVATAR_TONES, { message: 'Please choose one of the available colours.' })
  avatarTone?: AvatarTone;
}
