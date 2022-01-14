import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import Report from './entities/report.entity';
import Medicine from './entities/medicine.entity';
import Symptom from './entities/symptom.entity';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';
import Patient from 'src/patient/entities/patient.entity';
import Prescription from './entities/prescription.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Report,
      Medicine,
      Symptom,
      Patient,
      Prescription,
    ]),
  ],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
