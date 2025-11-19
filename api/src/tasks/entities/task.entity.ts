export class Task {
  id: number;
  patientId: number;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'done';
  dueDate: Date;
  createdAt: Date;
}
