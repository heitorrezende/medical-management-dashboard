import { Body, Controller, Get, Post } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { Patient } from './entities/patient.entity';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get()
  getPatients(): Patient[] {
    return this.patientsService.getPatients();
  }

  @Post()
  createPatient(@Body() createPatientDto: CreatePatientDto): Patient {
    return this.patientsService.createPatient(createPatientDto);
  }
}
