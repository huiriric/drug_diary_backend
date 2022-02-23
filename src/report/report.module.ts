import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import Report from './entities/report.entity';
import Medicine from './entities/medicine.entity';
import Symptom from './entities/symptom.entity';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';
import Patient from 'src/patient/entities/patient.entity';
import Memo from './entities/memo.entity';
import MediCare from './entities/mediCare.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Report,
      Medicine,
      Symptom,
      Patient,
      Memo,
      MediCare,
    ]),
  ],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
