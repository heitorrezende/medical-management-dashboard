import { ApiProperty } from '@nestjs/swagger';

export class Task {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  patientId: number;

  @ApiProperty({ example: 'Complete therapy session' })
  title: string;

  @ApiProperty({
    example: 'Conduct the scheduled therapy session with the patient',
  })
  description: string;

  @ApiProperty({ enum: ['pending', 'in_progress', 'done'], example: 'pending' })
  status: 'pending' | 'in_progress' | 'done';

  @ApiProperty({ example: '2023-11-25T00:00:00.000Z' })
  dueDate: Date;

  @ApiProperty({ example: '2023-11-20T10:00:00.000Z' })
  createdAt: Date;
}
