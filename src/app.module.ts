import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import { Report } from './patient/entities/report.entity';
import Patient from './patient/entities/patient.entity';
import { PatientModule } from './patient/patient.module';

@Module({
  imports: [ 
    TypeOrmModule.forRoot({
    "type": "postgres",
    "host": "localhost",
    "port": 5432,
    "username": "hadhradmin",
    "password": "herings2015",
    "database": "hadhr",
    "synchronize": true,
    "logging": false,
    "entities":[Patient, Report], 
  }), PatientModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
