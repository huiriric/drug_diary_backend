import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PatientInfo } from "src/patient/entities/patient.entity";
import Schedule, { medicineApi } from "./entities/schedule.entity";
import { ScheduleController } from "./schedule.controller";
import { ScheduleService } from "./schedule.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Schedule,
      PatientInfo,
      medicineApi,
    ])
  ],
  controllers: [ScheduleController],
  providers: [ScheduleService]
})
export class ScheduleModule { }