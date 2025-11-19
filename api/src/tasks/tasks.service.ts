import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      patientId: 1,
      title: 'Task 1',
      description: 'Description task 1',
      status: 'pending',
      dueDate: new Date('2025-12-01'),
      createdAt: new Date('2025-11-19'),
    },
    {
      id: 2,
      patientId: 2,
      title: 'Task 2',
      description: 'Description task 2',
      status: 'in_progress',
      dueDate: new Date('2025-12-05'),
      createdAt: new Date('2025-11-18'),
    },
  ];

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: number): Task {
    const task = this.tasks.find((task) => task.id === id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  create(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.tasks.length + 1,
      ...createTaskDto,
      dueDate: new Date(createTaskDto.dueDate),
      createdAt: new Date(),
    };
    this.tasks.push(newTask);
    return newTask;
  }

  update(id: number, updateTaskDto: UpdateTaskDto): Task {
    const task = this.findOne(id);
    Object.assign(task, updateTaskDto);
    if (updateTaskDto.dueDate) {
      task.dueDate = new Date(updateTaskDto.dueDate);
    }
    return task;
  }

  remove(id: number): void {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    this.tasks.splice(index, 1);
  }
}
