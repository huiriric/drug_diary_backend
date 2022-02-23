import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailService } from 'src/mail/mail.service';
import MediCare from 'src/report/entities/mediCare.entity';
import Medicine from 'src/report/entities/medicine.entity';
import Memo from 'src/report/entities/memo.entity';
import Report from 'src/report/entities/report.entity';
import Symptom from 'src/report/entities/symptom.entity';
import Patient, { Notify, PatientInfo } from './entities/patient.entity';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Patient,
      PatientInfo,
      Memo,
      Report,
      Notify,
      Medicine,
      Symptom,
      MediCare,
    ]),
  ],
  controllers: [PatientController],
  providers: [PatientService, MailService],
})
export class PatientModule {}
