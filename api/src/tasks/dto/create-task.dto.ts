import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsDateString,
  IsEnum,
} from 'class-validator';

export class CreateTaskDto {
  @IsNumber()
  patientId: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  description: string;

  @IsEnum(['pending', 'in_progress', 'done'])
  status: 'pending' | 'in_progress' | 'done';

  @IsDateString()
  dueDate: string;
}
