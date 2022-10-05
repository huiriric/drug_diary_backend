import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ScheduleDto } from "./dtos/schedule.dto";
import { ScheduleOutputDto } from "./dtos/schedule.output.dto";
import Schedule from "./entities/schedule.entity";

@Injectable()
export class ScheduleService {
  constructor(
    @InjectRepository(Schedule) private readonly schedule: Repository<Schedule>
  ) {}

  async postSchedule(schedule: ScheduleDto): Promise<ScheduleOutputDto> {
    const result = new ScheduleOutputDto();
    try {
      
      const savedSchedule = await this.schedule.save(schedule);
      result.email = savedSchedule.email;
      result.drug = savedSchedule.drug;
      result.ok = true;
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '스케쥴 등록 실패'
    }
    console.log(' result>> ', result);
    return result;
  }

  // async getSchedule()
}