import { Body, Controller, Post } from "@nestjs/common";
import { ApiBody, ApiResponse } from "@nestjs/swagger";
import { ScheduleDto } from "./dtos/schedule.dto";
import { ScheduleOutputDto } from "./dtos/schedule.output.dto";
import { ScheduleService } from "./schedule.service";


@Controller('schedule')
export class ScheduleController {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Post('postSchedule')
  @ApiBody({type: ScheduleDto})
  @ApiResponse({
    status: 200,
    description: '스케쥴 입력 성공',
    type: ScheduleDto
  })
  async postSchedule(@Body() schedule: ScheduleDto):Promise<ScheduleOutputDto> {
    return this.scheduleService.postSchedule(schedule);
  }

}