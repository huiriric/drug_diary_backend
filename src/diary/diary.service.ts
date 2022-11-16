import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { PatientInfo } from "src/patient/entities/patient.entity";
import { getManager, Repository } from "typeorm";
import { glucoseDto, pressureDto, weightDto } from "./dtos/diary.dto";
import { DiaryOutputDto, glucoseOutputDto, pressureOutputDto, weightOutputDto } from "./dtos/diary.output.dto";
import Glucose from "./entities/glucose.entity";
import Pressure from "./entities/pressure.entity";
import Weight from "./entities/weight.entity";

@Injectable()
export class DiaryService {
  constructor(
    @InjectRepository(Pressure) private readonly pressure: Repository<Pressure>,
    @InjectRepository(Glucose) private readonly glucose: Repository<Glucose>,
    @InjectRepository(Weight) private readonly weight: Repository<Weight>,
    @InjectRepository(PatientInfo) private readonly patientInfo: Repository<PatientInfo>,
  ) { }

  async postPressure(pressure: pressureDto): Promise<DiaryOutputDto> {
    const result = new DiaryOutputDto();

    try {
      const savedPressure = await this.pressure.save(pressure);
      result.data = pressure.highpressure;
      result.ok = true;
      console.log(pressure.highpressure + ' ' + pressure.lowpressure);
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '혈압 정보를 저장하던 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async postGlucose(glucose: glucoseDto): Promise<DiaryOutputDto> {
    const result = new DiaryOutputDto();

    try {
      const savedGlucose = await this.glucose.save(glucose);
      result.data = glucose.glucose;
      console.log(glucose.glucose_value + ' ' + glucose.glucose);
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '혈당 정보를 저장하던 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async postWeight(weight: weightDto): Promise<DiaryOutputDto> {
    const result = new DiaryOutputDto();

    try {
      const savedWeight = await this.weight.save(weight);
      const info = await this.patientInfo.findOne({
        email: weight.email
      });
      //patient info에도 가장 최근 몸무게로 업데이트
      info.weight = weight.weight;
      const saveTOInfo = await this.patientInfo.save(info);

      result.data = weight.weight;
      result.ok = true;
      console.log(weight.weight);
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '체중 정보를 저장하던 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getPressure(email: string): Promise<pressureOutputDto> {
    const result = new pressureOutputDto();
    const entityManager = getManager();

    try {
      result.data = await entityManager.query(
        `select * from public.pressure
        where email = '`+ email + `'
        order by date desc, hour desc, minute desc`
      )
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '혈압 기록을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getGlucose(email: string): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 기록을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getEmptyGlucose(email: string): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and (glucose_value = '공복' or glucose_value = '아침 식전' or glucose_value = '점심 식전' or glucose_value = '저녁 식전')
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 기록을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getFullGlucose(email: string): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and (glucose_value = '아침 식후' or glucose_value = '점심 식후' or glucose_value = '저녁 식후')
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 기록을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getEtcGlucose(email: string): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and (glucose_value = '운동 전' or glucose_value = '운동 후' or glucose_value = '새벽' or glucose_value = '자기전')
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 기록을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getWeight(email: string): Promise<weightOutputDto> {
    const result = new weightOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.weight
        where email = '`+ email + `'
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '체중 기록을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getPressureTable(email: string, year: number, month: number): Promise<pressureOutputDto> {
    const pressureList = new Array<pressureDto>();
    const result = new pressureOutputDto();
    const entitymanager = getManager();

    var from = new Date(year.toString() + '-' + month.toString() + '-' + '1');
    var to = new Date(from);
    to = new Date(to.setMonth(to.getMonth() + 1));

    try {
      const list = await entitymanager.query(
        `SELECT * FROM public.pressure
        where to_char(date,'YYYY-MM-DD') like '`+ year.toString() + '-' + month.toString() + '%' + `'
        ORDER BY date ASC `
      )
      // console.log(list);
      while (from < to) {
        const pressure = new pressureDto();
        // console.log(from);
        pressure.date = from;
        pressure.email = email;
        pressure.highpressure = 0;
        pressure.lowpressure = 0;
        console.log(pressure.date + ' ' + list[0].date)
        var count = 0;
        for (var j = 0; j < list.length; j++) {
          if (pressure.date == list[j].date) {
            console.log('yes!');
            pressure.highpressure += list[j].highpressure;
            pressure.lowpressure += list[j].lowpressure;
            count++;
          }
        }
        if (count == 0) {
          pressure.highpressure = null;
          pressure.lowpressure = null;
        } else {
          pressure.highpressure = pressure.highpressure / count;
          pressure.lowpressure = pressure.lowpressure / count;
        }
        pressureList.push(pressure);
        from = new Date(from.setDate(from.getDate() + 1))
      }
      console.log('---------------------------------')
      console.log(pressureList)
      result.data = pressureList;
      result.ok = true;

    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = ex;
    }

    return result;
  }
}