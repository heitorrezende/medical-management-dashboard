import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  @ApiProperty({ example: 1 })
  id: number;

  @Column()
  @ApiProperty({ example: 1 })
  patientId: number;

  @Column()
  @ApiProperty({ example: 'Complete therapy session' })
  title: string;

  @Column({ nullable: true })
  @ApiProperty({
    example: 'Conduct the scheduled therapy session with the patient',
  })
  description: string;

  @Column({
    type: 'simple-enum',
    enum: ['pending', 'in_progress', 'done'],
    default: 'pending',
  })
  @ApiProperty({ enum: ['pending', 'in_progress', 'done'], example: 'pending' })
  status: 'pending' | 'in_progress' | 'done';

  @Column({ type: 'date' })
  @ApiProperty({ example: '2023-11-25T00:00:00.000Z' })
  dueDate: Date;

  @CreateDateColumn()
  @ApiProperty({ example: '2023-11-20T10:00:00.000Z' })
  createdAt: Date;
}
