import { ApiProperty } from '@nestjs/swagger';

export class Patient {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'John Doe' })
  fullName: string;

  @ApiProperty({ example: '2023-11-20T10:00:00.000Z' })
  createdAt: Date;
}
