import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { getImgDto, getScheduleDto, OCRDto, ScheduleDto } from "./dtos/schedule.dto";
import { getScheduleOutputDto, mediImgOutputDto, OCROutputDto, ScheduleOutputDto } from "./dtos/schedule.output.dto";
import { ScheduleService } from "./schedule.service";
import * as firebase from 'firebase-admin';
import { getRepository } from "typeorm";
import { PatientInfo } from "src/patient/entities/patient.entity";
import { CoreOutput } from "src/common/dtos/output.dto";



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

  @Post('deleteOne')
  @ApiResponse({
    status: 200,
    description: '해당 스케쥴 delete 성공',
    type: ScheduleOutputDto,
  })
  async deleteOneSchedule(@Body() schedule: ScheduleDto): Promise<ScheduleOutputDto> {
    return this.scheduleService.deleteOneSchedule(schedule);
  }

  @Post('deleteAll')
  @ApiResponse({
    status: 200,
    description: '해당 약에 대한 모든 스케쥴 delete 성공',
    type: ScheduleOutputDto,
  })
  async deleteAllSchedule(@Body() schedule: ScheduleDto): Promise<ScheduleOutputDto> {
    return this.scheduleService.deleteAllSchedule(schedule);
  }

  @Get('firebase/:email')
  async postFire(@Param('email') email: string) {
    const title = '복약 알림 테스트'
    const body = '알림 확인'
    var payload = {};

    const Info = await getRepository(PatientInfo).findOne({
      email: email
    })
    const token = Info.token
    try {
      payload = {
        notification: {
          title,
          body
        }
      };
      console.log('복약 알림 테스트');
    } catch (error) {
      console.log(error)
    }

    return Promise.all([await firebase.messaging().sendToDevice(token, payload)]);
  }

  // @Post('getOCRresult')
  // @ApiOperation({
  //   summary: 'OCRresult',
  //   description: 'OCRresult'
  // })
  // @ApiResponse({
  //   status: 200, description: 'OCRresult 성공'
  // })
  // getOCRresult(@Body() prompt: OCRDto): Promise<OCROutputDto> {
  //   return this.scheduleService.getOCRresult(prompt.prompt);
  // }

  @Post('mediImage')
  @ApiOperation({
    summary: '약 사진 가져오기',
    description: '약 사진 가져오기'
  })
  @ApiResponse({
    status: 200,
    description: '약 사진 가져오기 성공'
  })
  mediImage(@Body() medicine: getImgDto): Promise<mediImgOutputDto> {
    return this.scheduleService.mediImage(medicine);
  }
  

  // @Get('medicineApi')
  // @ApiOperation({
  //   summary: 'medicineApi db에 연결',
  //   description: 'medicineApi db에 연결'
  // })
  // @ApiResponse({
  //   status: 200,
  //   description: 'Api db 연결 성공'
  // })
  // MedicineApi(): Promise<CoreOutput> {
  //   return this.scheduleService.medicineApi();
  // }
}