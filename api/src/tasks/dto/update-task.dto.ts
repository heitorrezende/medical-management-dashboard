import {
  IsOptional,
  IsString,
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsEnum,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsSafeString } from '../../validators/safe-string.validator';

export class UpdateTaskDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber()
  patientId?: number;

  @ApiPropertyOptional({ example: 'Updated therapy session' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @IsSafeString()
  @Transform(({ value }) => value?.trim())
  title?: string;

  @ApiPropertyOptional({ example: 'Updated description' })
  @IsOptional()
  @IsString()
  @IsSafeString()
  @Transform(({ value }) => value?.trim())
  description?: string;

  @ApiPropertyOptional({
    enum: ['pending', 'in_progress', 'done'],
    example: 'in_progress',
  })
  @IsOptional()
  @IsEnum(['pending', 'in_progress', 'done'])
  status?: 'pending' | 'in_progress' | 'done';

  @ApiPropertyOptional({ example: '2023-11-26' })
  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
