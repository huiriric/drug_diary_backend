import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PatientInfo } from "src/patient/entities/patient.entity";
import { DiaryController } from "./diary.controller";
import { DiaryService } from "./diary.service";
import Dyslipidemia from "./entities/dyslipidemia.entity";
import Glucose from "./entities/glucose.entity";
import Pressure from "./entities/pressure.entity";
import Weight from "./entities/weight.entity";


@Module({
  imports: [
    TypeOrmModule.forFeature([
      Pressure,
      Glucose,
      Weight,
      PatientInfo,
      Dyslipidemia
    ])
  ],
  controllers: [DiaryController],
  providers: [DiaryService]
})
export class DiaryModule { }