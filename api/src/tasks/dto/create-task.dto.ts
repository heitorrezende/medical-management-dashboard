import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsDateString,
  IsEnum,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IsSafeString } from '../../validators/safe-string.validator';

export class CreateTaskDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  patientId: number;

  @ApiProperty({ example: 'Complete therapy session' })
  @IsString()
  @IsNotEmpty()
  @IsSafeString()
  @Transform(({ value }) => value?.trim())
  title: string;

  @ApiProperty({
    example: 'Do therapy session with the patient',
  })
  @IsString()
  @IsSafeString()
  @Transform(({ value }) => value?.trim())
  description: string;

  @ApiProperty({ enum: ['pending', 'in_progress', 'done'], example: 'pending' })
  @IsEnum(['pending', 'in_progress', 'done'])
  status: 'pending' | 'in_progress' | 'done';

  @ApiProperty({ example: '2025-11-20' })
  @IsDateString()
  dueDate: string;
}
