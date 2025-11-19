import {
  IsOptional,
  IsString,
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsEnum,
} from 'class-validator';

export class UpdateTaskDto {
  @IsOptional()
  @IsNumber()
  patientId?: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(['pending', 'in_progress', 'done'])
  status?: 'pending' | 'in_progress' | 'done';

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
