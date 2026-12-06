import { Transform } from 'class-transformer';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

const emptyToNull = ({ value }: { value: unknown }): unknown => {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export class UpdateMembershipDto {
  @ApiPropertyOptional({ example: 'Product designer', maxLength: 80 })
  @IsOptional()
  @Transform(emptyToNull)
  @IsString({ message: 'Please use text for your job title.' })
  @MaxLength(80, { message: 'Your job title can be up to 80 characters.' })
  jobTitle?: string | null;
}
