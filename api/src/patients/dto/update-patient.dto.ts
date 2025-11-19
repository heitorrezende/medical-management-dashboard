import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UpdatePatientDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  fullName?: string;
}
