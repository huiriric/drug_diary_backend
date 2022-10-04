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
import Memo from './report/entities/memo.entity';
import MediCare from './report/entities/mediCare.entity';
import Schedule from './schedule/entities/schedule.entity';
import { ScheduleModule } from './schedule/schedule.module';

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
        Memo,
        Notify,
        MediCare,
        Schedule
      ],
    }),
    PatientModule,
    ReportModule,
    MailModule,
    ScheduleModule,
  ],
  controllers: [],
  providers: [MailService],
})
export class AppModule {}
