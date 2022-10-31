import { Body, Controller, Get, Post } from "@nestjs/common";
import { ApiBody, ApiResponse } from "@nestjs/swagger";
import { getScheduleDto, ScheduleDto } from "./dtos/schedule.dto";
import { getScheduleOutputDto, ScheduleOutputDto } from "./dtos/schedule.output.dto";
import { ScheduleService } from "./schedule.service";


@Controller('schedule')
export class ScheduleController {
  constructor(private readonly scheduleService: ScheduleService) { }

  @Post('postSchedule')
  @ApiBody({ type: ScheduleDto })
  @ApiResponse({
    status: 200,
    description: '스케쥴 입력 성공',
    type: ScheduleDto
  })
  async postSchedule(@Body() schedule: ScheduleDto): Promise<ScheduleOutputDto> {
    return this.scheduleService.postSchedule(schedule);
  }

  @Post('getSchedule')
  @ApiResponse({
    status: 200,
    description: '스케쥴 get 성공',
    type: getScheduleOutputDto,
  })
  async getSchedule(@Body() getSchedule: getScheduleDto): Promise<getScheduleOutputDto> {
    return this.scheduleService.getSchedule(getSchedule);
  }
}