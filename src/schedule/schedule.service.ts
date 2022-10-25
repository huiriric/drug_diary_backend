import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { getScheduleDto, notificationDto, ScheduleDto } from "./dtos/schedule.dto";
import { getScheduleOutputDto, ScheduleOutputDto } from "./dtos/schedule.output.dto";
import Schedule from "./entities/schedule.entity";
import * as firebase from 'firebase-admin';
import { ServiceAccount } from 'firebase-admin';
import { CoreOutput } from "src/common/dtos/output.dto";
import Patient, { PatientInfo } from "src/patient/entities/patient.entity";
import { patientEntityDto } from "src/patient/dtos/patient.dto";

@Injectable()
export class ScheduleService {
  constructor(
    @InjectRepository(Schedule) private readonly schedule: Repository<Schedule>,
    @InjectRepository(PatientInfo) private readonly patientInfo: Repository<PatientInfo>

  ) {
    const serviceAccount = require('../../serviceAccountkey.json');
    firebase.initializeApp({
      credential: firebase.credential.cert(serviceAccount as ServiceAccount),
    })
  }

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

  async sendFirebaseMessages(scheduleDto: ScheduleDto): Promise<CoreOutput> {
    const result = new CoreOutput();
    const schedule = require('node-schedule')
    var patientInfo = await this.patientInfo.findOne({
      email: scheduleDto.email
    });
    try {

      const token = patientInfo.token;
      for (var i = 0; i < scheduleDto.number; i++) {
        const title = '복약 알림';
        const body = scheduleDto.drug;

        if (scheduleDto.alarm[i]) {
          const date = new Date(parseInt(scheduleDto.startday.toString().split('-')[0]), parseInt(schedule.startday.toString().split('-')[1]), parseInt(schedule.startday.toString().split('-')[2]), schedule.hours[i], schedule.minutes[i], 0);
          const send = schedule.scheduleJob(date, async function () {
            const payload = {
              notification: {
                title,
                body
              }
            };
            Promise.all([await firebase.messaging().sendToDevice(token, payload)]);
          })
        }
      };

      result.ok = true;
      result.error = 'Firebase 알림 추가'
    } catch (ex) {
      console.log(ex);
      result.error = ex;
      result.ok = false;
    }

    return result;
  }

  async getSchedule(getSchedule: getScheduleDto): Promise<getScheduleOutputDto> {
    const result = new getScheduleOutputDto();
    try {
      const schedule = await this.schedule.find({
        email: getSchedule.email,
        startday: getSchedule.date,
      });
      result.list = schedule;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '스케쥴 리스트를 가져오는 도중 오류가 발생했습니다.';
    }
    return result;
  }
}