import { Module } from '@nestjs/common';
import { TypeOrmModule } from "@nestjs/typeorm";
import { Report } from './entities/report.entity';
import Patient from "./entities/patient.entity";
import { PatientController } from "./patient.controller";
import { PatientService } from "./patient.service";

@Module({
    imports:[TypeOrmModule.forFeature([Patient, Report])],
    controllers:[PatientController],
    providers:[PatientService],
})
 
export class PatientModule{}