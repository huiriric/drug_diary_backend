import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { scheduled } from 'rxjs';
import Weight from 'src/diary/entities/weight.entity';
import { MailService } from 'src/mail/mail.service';
import MediCare from 'src/report/entities/mediCare.entity';
import Medicine from 'src/report/entities/medicine.entity';
import Report from 'src/report/entities/report.entity';
import Symptom from 'src/report/entities/symptom.entity';
import Schedule from 'src/schedule/entities/schedule.entity';
import Patient, { Notify, PatientInfo } from './entities/patient.entity';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';
import Dyslipidemia from 'src/diary/entities/dyslipidemia.entity';
import Glucose from 'src/diary/entities/glucose.entity';
import Pressure from 'src/diary/entities/pressure.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Patient,
      PatientInfo,
      Report,
      Notify,
      Medicine,
      Symptom,
      MediCare,
      Schedule,
      Weight,
      Glucose,
      Pressure,
      Dyslipidemia,

    ]),
  ],
  controllers: [PatientController],
  providers: [PatientService, MailService],
})
export class PatientModule { }
