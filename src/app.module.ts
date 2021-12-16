import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import Report from './report/entities/report.entity';
import Patient from './patient/entities/patient.entity';
import { PatientModule } from './patient/patient.module';
import Medicine from './report/entities/medicine.entity';
import Symptom from './report/entities/symptom.entity';
import { ReportModule } from './report/report.module';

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
      entities: [Patient, Report, Medicine, Symptom],
    }),
    PatientModule,
    ReportModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
