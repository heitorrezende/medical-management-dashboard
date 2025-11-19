import { Injectable } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { Patient } from './entities/patient.entity';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientsService {
  private patients: Patient[] = [
    {
      id: 1,
      fullName: 'John Doe1',
      createdAt: new Date('2023-01-15'),
    },
    {
      id: 2,
      fullName: 'John Doe2',
      createdAt: new Date('2023-02-20'),
    },
    {
      id: 3,
      fullName: 'John Doe3',
      createdAt: new Date('2023-03-10'),
    },
    {
      id: 4,
      fullName: 'John Doe4',
      createdAt: new Date('2023-04-05'),
    },
    {
      id: 5,
      fullName: 'John Doe5',
      createdAt: new Date('2023-05-12'),
    },
  ];

  findOne(id: number): Patient {
    const patient = this.patients.find((patient) => patient.id === id);
    if (!patient) {
      throw new Error(`Patient with ID ${id} not found`);
    }
    return patient;
  }

  getPatients(): Patient[] {
    return this.patients;
  }

  createPatient(createPatientDto: CreatePatientDto): Patient {
    const newPatient: Patient = {
      id: this.patients.length + 1,
      fullName: createPatientDto.fullName,
      createdAt: new Date(),
    };
    this.patients.push(newPatient);
    return newPatient;
  }

  updatePatient(id: number, updatePatientDto: UpdatePatientDto): Patient {
    const patient = this.findOne(id);
    if (updatePatientDto.fullName !== undefined) {
      patient.fullName = updatePatientDto.fullName;
    }
    return patient;
  }
}
