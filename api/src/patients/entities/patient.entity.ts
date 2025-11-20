import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Patient {
  @PrimaryGeneratedColumn()
  @ApiProperty({ example: 1 })
  id: number;

  @Column()
  @ApiProperty({ example: 'John Doe' })
  fullName: string;

  @CreateDateColumn()
  @ApiProperty({ example: '2023-11-20T10:00:00.000Z' })
  createdAt: Date;
}
