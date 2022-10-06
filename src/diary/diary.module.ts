import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiaryController } from "./diary.controller";
import { DiaryService } from "./diary.service";
import Glucose from "./entities/glucose.entity";
import Pressure from "./entities/pressure.entity";
import Weight from "./entities/weight.entity";


@Module({
  imports: [
    TypeOrmModule.forFeature([
      Pressure,
      Glucose,
      Weight
    ])
  ],
  controllers: [DiaryController],
  providers: [DiaryService]
})
export class DiaryModule { }