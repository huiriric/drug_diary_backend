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
    // console.log(' result>> ', result);
    return result;
  }

  async getSchedule(getSchedule: getScheduleDto): Promise<getScheduleOutputDto> {
    const result = new getScheduleOutputDto();
    try {
      const schedule = await this.schedule.find({
        email: getSchedule.email,
        day: getSchedule.date,
      });
      schedule.sort((a, b) => a['id'] - b['id']);
      result.list = schedule;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '스케쥴 리스트를 가져오는 도중 오류가 발생했습니다.';
    }
    return result;
  }

  async deleteOneSchedule(schedule: ScheduleDto): Promise<ScheduleOutputDto> {
    const result = new ScheduleOutputDto();
    try {
      const deleted = await this.schedule.delete(
        schedule
      );
      result.drug = schedule.drug;
      result.email = schedule.email;
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = ex;

    }
    return result;
  }

  async deleteAllSchedule(schedule: ScheduleDto): Promise<ScheduleOutputDto> {
    const result = new ScheduleOutputDto();
    try {
      const deleted = await this.schedule.delete(
        {
          email: schedule.email,
          drug: schedule.drug
        }
      );
      result.drug = schedule.drug;
      result.email = schedule.email;
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = ex;

    }
    return result;
  }
}