import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import Report from './report/entities/report.entity';
import Patient, {
  PatientInfo,
  Notify,
} from './patient/entities/patient.entity';
import { PatientModule } from './patient/patient.module';
import Medicine from './report/entities/medicine.entity';
import Symptom from './report/entities/symptom.entity';
import { ReportModule } from './report/report.module';
import { MailService } from './mail/mail.service';
import { MailModule } from './mail/mail.module';
import MediCare from './report/entities/mediCare.entity';
import Schedule, { medicineApi } from './schedule/entities/schedule.entity';
import Pressure from './diary/entities/pressure.entity';
import Glucose from './diary/entities/glucose.entity';
import Weight from './diary/entities/weight.entity';
import { DiaryModule } from './diary/diary.module';
import { ScheduleModule } from './schedule/schedule.module';
import Dyslipidemia from './diary/entities/dyslipidemia.entity';
import { MedraCode } from './report/entities/medra.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'hadhradmin',
      password: 'herings2015',
      database: 'hadhr',
      synchronize: true,
      logging: false,
      entities: [
        Patient,
        PatientInfo,
        Report,
        Medicine,
        Symptom,
        Notify,
        MediCare,
        Schedule,
        Pressure,
        Glucose,
        Weight,
        Dyslipidemia,
        medicineApi,
        MedraCode
      ],
    }),
    PatientModule,
    ReportModule,
    MailModule,
    ScheduleModule,
    DiaryModule,
  ],
  providers: [MailService],
})
export class AppModule { }
