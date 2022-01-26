import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailService } from 'src/mail/mail.service';
import Memo from 'src/report/entities/memo.entity';
import Report from 'src/report/entities/report.entity';
import Patient, { Notify, PatientInfo } from './entities/patient.entity';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Patient, PatientInfo, Memo, Report, Notify]),
  ],
  controllers: [PatientController],
  providers: [PatientService, MailService],
})
export class PatientModule {}
