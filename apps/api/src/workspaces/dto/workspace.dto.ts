import { Transform } from 'class-transformer';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

const trim = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

const emptyToNull = ({ value }: { value: unknown }): unknown => {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export class CreateWorkspaceDto {
  @ApiProperty({ example: 'Northstar Studio', minLength: 2, maxLength: 80 })
  @Transform(trim)
  @IsString({ message: 'Please give your space a name.' })
  @MinLength(2, { message: 'Your space name needs at least 2 characters.' })
  @MaxLength(80, { message: 'Your space name can be up to 80 characters.' })
  name!: string;

  @ApiPropertyOptional({ example: 'A warm home for our best ideas.' })
  @IsOptional()
  @Transform(emptyToNull)
  @IsString({ message: 'Please use text for the description.' })
  @MaxLength(200, { message: 'The description can be up to 200 characters.' })
  description?: string | null;
}

export class UpdateWorkspaceDto {
  @ApiPropertyOptional({ example: 'Northstar Studio', minLength: 2, maxLength: 80 })
  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Please use text for the space name.' })
  @MinLength(2, { message: 'Your space name needs at least 2 characters.' })
  @MaxLength(80, { message: 'Your space name can be up to 80 characters.' })
  name?: string;

  @ApiPropertyOptional({ example: 'A warm home for our best ideas.' })
  @IsOptional()
  @Transform(emptyToNull)
  @IsString({ message: 'Please use text for the description.' })
  @MaxLength(200, { message: 'The description can be up to 200 characters.' })
  description?: string | null;
}
