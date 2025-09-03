import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { getManager, Repository } from 'typeorm';
import {
  getImgDto,
  getScheduleDto,
  ScheduleDto,
} from './dtos/schedule.dto';
import {
  getScheduleOutputDto,
  mediImgOutputDto,
  OCROutputDto,
  ScheduleOutputDto,
} from './dtos/schedule.output.dto';
import Schedule, { medicineApi } from './entities/schedule.entity';
import * as firebase from 'firebase-admin';
import { ServiceAccount } from 'firebase-admin';
import { CoreOutput } from 'src/common/dtos/output.dto';
import Patient, { PatientInfo } from 'src/patient/entities/patient.entity';
import e, { json } from 'express';

@Injectable()
export class ScheduleService {
  constructor(
    @InjectRepository(Schedule) private readonly schedule: Repository<Schedule>,
    @InjectRepository(PatientInfo)
    private readonly patientInfo: Repository<PatientInfo>,
    @InjectRepository(medicineApi) private readonly MedicineApi: Repository<medicineApi>,
  ) {
    const serviceAccount = require('../../serviceAccountkey.json');
    firebase.initializeApp({
      credential: firebase.credential.cert(serviceAccount as ServiceAccount),
    });
  }

  async postSchedule(schedule: ScheduleDto): Promise<ScheduleOutputDto> {
    const result = new ScheduleOutputDto();
    try {
      const savedSchedule = await this.schedule.save(schedule);

      result.email = savedSchedule.email;
      result.drug = savedSchedule.drug;
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '스케쥴 등록 실패';
    }
    // console.log(' result>> ', result);
    return result;
  }

  async getSchedule(
    getSchedule: getScheduleDto,
  ): Promise<getScheduleOutputDto> {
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
      const deleted = await this.schedule.delete(schedule);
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
      const deleted = await this.schedule.delete({
        email: schedule.email,
        drug: schedule.drug,
      });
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

  async mediImage(medicines: getImgDto): Promise<mediImgOutputDto> {
    const result = new mediImgOutputDto();
    const entityManager = getManager();

    try {
      const imageList: (string | string[])[] = [];
      for await (const medicine of medicines.list) {
        const mediImg = await entityManager.query(`
        select name, image from public.medicine_api
        where name like '%${medicine}%'
        `)
        console.log(mediImg)
        if (mediImg.length == 1) {
          imageList.push(mediImg[0]['image']);
        } else if (mediImg.length > 1) { 
          let tmpList = [];
          mediImg.forEach(e => {
            tmpList.push(e['image'])
          });
          imageList.push(tmpList)
        } else {
          imageList.push('');
        }
      }
      console.log(imageList)
      result.list = imageList;
      result.ok = true;
      
    } catch (error) {
      console.log(error)
      result.ok = false;
      result.error = '약 사진을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }
}
