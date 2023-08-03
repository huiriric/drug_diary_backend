import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { PatientInfo } from "src/patient/entities/patient.entity";
import { getManager, Repository } from "typeorm";
import { dyslipidemiaDto, glucoseDto, glucoseTableDto, pressureDto, weightDto } from "./dtos/diary.dto";
import { DiaryOutputDto, dyslipidemiaOutputDto, glucoseOutputDto, glucoseTableOutputDto, pressureOutputDto, recentDyslipidemiaOutputDto, recentGlucoseOutputDto, recentpressureOutputDto, recentWeightOutputDto, weightOutputDto } from "./dtos/diary.output.dto";
import Dyslipidemia from "./entities/dyslipidemia.entity";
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
    @InjectRepository(Dyslipidemia) private readonly dyslipidemia: Repository<Dyslipidemia>,
  ) { }

  async postPressure(pressure: pressureDto): Promise<DiaryOutputDto> {
    const result = new DiaryOutputDto();

    try {
      const savedPressure = await this.pressure.save(pressure);
      result.data = pressure.highpressure;
      result.ok = true;
      // console.log(pressure.highpressure + ' ' + pressure.lowpressure);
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
      // console.log(glucose.glucose_value + ' ' + glucose.glucose);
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
      // console.log(weight.weight);
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '체중 정보를 저장하던 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async postDyslipidemia(dyslipidemia: dyslipidemiaDto): Promise<DiaryOutputDto> {
    const result = new DiaryOutputDto();

    try {
      const save = await this.dyslipidemia.save(dyslipidemia);

      result.ok = true;
      result.data = dyslipidemia.cholesterol;
    } catch (error) {
      console.log(error)
      result.ok = false;
      result.error = '이상지질혈증 정보를 저장하던 도중 오류가 발생했습니다.';
      
    }
    return result;
  }

  ////////////////////////////////////////////////////////////////////// Average

  async getPressureAver(email: string, year: number, month: number): Promise<pressureOutputDto> {
    const result = new pressureOutputDto();
    const entityManager = getManager();
    const beforeMonth = new Date(year,month-1);

    try {
      result.data = await entityManager.query(
        `select * from public.pressure
        where email = '`+ email + `'
        and (to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%' or to_char(date,'YYYY-MM-DD') like '`+beforeMonth.getFullYear()+`-`+beforeMonth.getMonth()+`%')
        order by date desc, hour desc, minute desc`
      )
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '혈압 평균을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getGlucoseAver(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    const beforeMonth = new Date(year, month - 1);
    
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and (to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%' or to_char(date,'YYYY-MM-DD') like '`+beforeMonth.getFullYear()+`-`+beforeMonth.getMonth()+`%')
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 평균을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getEmptyGlucoseAver(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    const beforeMonth = new Date(year, month - 1);
    
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and (to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%' or to_char(date,'YYYY-MM-DD') like '`+beforeMonth.getFullYear()+`-`+beforeMonth.getMonth()+`%')
        and glucose_value like '%식전'
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 평균을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getFullGlucoseAver(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    const beforeMonth = new Date(year, month - 1);
    
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and (to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%' or to_char(date,'YYYY-MM-DD') like '`+beforeMonth.getFullYear()+`-`+beforeMonth.getMonth()+`%')
        and glucose_value like '%식후'
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 평균을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getEtcGlucoseAver(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    const beforeMonth = new Date(year, month - 1);
    
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and (to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%' or to_char(date,'YYYY-MM-DD') like '`+beforeMonth.getFullYear()+`-`+beforeMonth.getMonth()+`%')
        and (glucose_value = '기타' or glucose_value = '자기 전')
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '혈당 평균을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getWeightAver(email: string, year: number, month: number): Promise<weightOutputDto> {
    const result = new weightOutputDto();
    const entityManager = getManager();
    const beforeMonth = new Date(year, month - 1);
    
    try {
      result.data = await entityManager.query(
        `select * from public.weight
        where email = '`+ email + `'
        and (to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%' or to_char(date,'YYYY-MM-DD') like '`+beforeMonth.getFullYear()+`-`+beforeMonth.getMonth()+`%')
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '체중 평균을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  async getDyslipidemiaAver(email: string, year: number, month: number): Promise<dyslipidemiaOutputDto> {
    const result = new dyslipidemiaOutputDto();
    const entityManager = getManager();
    const beforeMonth = new Date(year, month - 1);
    
    try {
      result.data = await entityManager.query(
        `select * from public.dyslipidemia
        where email = '`+ email + `'
        and (to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%' or to_char(date,'YYYY-MM-DD') like '`+beforeMonth.getFullYear()+`-`+beforeMonth.getMonth()+`%')
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '이상지질혈증 평균을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }


  //////////////////////////////////////////////////////////////////////////////////////////////////// 리스트
  async getPressureList(email: string, year: number, month: number): Promise<pressureOutputDto> {
    const result = new pressureOutputDto();
    const entityManager = getManager();

    try {
      result.data = await entityManager.query(
        `select * from public.pressure
        where email = '`+ email + `'
        and to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%'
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

  async getGlucoseList(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%'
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

  async getEmptyGlucoseList(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%'
        and glucose_value like '%식전'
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

  async getFullGlucoseList(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%'
        and glucose_value like '%식후'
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

  async getEtcGlucoseList(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const result = new glucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.glucose
        where email = '`+ email + `'
        and to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%'
        and (glucose_value = '자기 전' or glucose_value = '기타')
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

  async getWeightList(email: string, year: number, month: number): Promise<weightOutputDto> {
    const result = new weightOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.weight
        where email = '`+ email + `'
        and to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%'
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

  async getDyslipidemiaList(email: string, year: number, month: number): Promise<dyslipidemiaOutputDto> {
    const result = new dyslipidemiaOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `select * from public.dyslipidemia
        where email = '`+ email + `'
        and to_char(date,'YYYY-MM-DD') like '`+year+`-`+month.toString().padStart(2,'0')+`%'
        order by date desc, hour desc, minute desc`
      );
      if (result.data != null || result.data.length > 0) {
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex)
      result.ok = false;
      result.error = '이상지질혈증 기록을 가져오는 도중 오류가 발생했습니다.'
    }
    return result;
  }

  //////////////////////////////////////////////////////////////////////////////////////////////////// 최근 값
  async recentPressure(email: string): Promise<recentpressureOutputDto> {

    const result = new recentpressureOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `SELECT * FROM public.pressure
        where email = '`+email+`'
        ORDER BY date desc, hour desc, minute desc
        limit 1`
      )
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '최근 혈압 Get 실패'
    }
    return result;
  }

  async recentFullGlucose(email: string): Promise<recentGlucoseOutputDto> {

    const result = new recentGlucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `SELECT * FROM public.glucose
        where email = '`+email+`'
        and glucose_value like '%식후'
        ORDER BY date desc, hour desc, minute desc
        limit 1`
      )
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '최근 식후 혈당 Get 실패'
    }
    return result;
  }

  async recentEmptyGlucose(email: string): Promise<recentGlucoseOutputDto> {

    const result = new recentGlucoseOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `SELECT * FROM public.glucose
        where email = '`+email+`'
        and glucose_value like '%식전'
        ORDER BY date desc, hour desc, minute desc
        limit 1`
      )
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '최근 식전 혈당 Get 실패'
      
    }
    return result;
  }

  async recentWeight(email: string): Promise<recentWeightOutputDto> {

    const result = new recentWeightOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `SELECT * FROM public.weight
        where email = '`+email+`'
        ORDER BY date desc, hour desc, minute desc
        limit 1`
      )
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '최근 몸무게 Get 실패'
    }
    return result;
  }

  async recentDyslipidemia(email: string): Promise<recentDyslipidemiaOutputDto> {

    const result = new recentDyslipidemiaOutputDto();
    const entityManager = getManager();
    try {
      result.data = await entityManager.query(
        `SELECT * FROM public.dyslipidemia
        where email = '`+email+`'
        ORDER BY date desc, hour desc, minute desc
        limit 1`
      )
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '최근 이상지질혈증 Get 실패'
    }
    return result;
  }





  /////////////////////////////////////////////////// Chart

  async getPressureChart(email: string, year: number, month: number): Promise<pressureOutputDto> {
    const pressureList = new Array<pressureDto>();
    const result = new pressureOutputDto();
    const entitymanager = getManager();

    var from = new Date(year.toString() + '-' + month.toString().padStart(2,'0') + '-' + '1');
    // from.setHours(9, 0, 0);
    var to = new Date(from);
    to = new Date(to.setMonth(to.getMonth() + 1));

    try {
      const list = await entitymanager.query(
        `SELECT * FROM public.pressure 
        where email = '`+email+`' and to_char(date,'YYYY-MM-DD') like '`+ year + `-` + month.toString().padStart(2,'0') + `%'
        ORDER BY date ASC, hour ASC, minute ASC`
      )
      // console.log(list);
      while (from < to) {
        
        var count = 0;
        var dupCount = 0;

        for (var j = 0; j < list.length; j++) {
          if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) 
            count++;
          
        }
        if (count != 0) {
          for (var j = 0; j < list.length; j++) {
            const pressure = new pressureDto();
            pressure.date = from;
            pressure.email = email;
            pressure.highpressure = 0;
            pressure.lowpressure = 0;
            if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) {
              pressure.highpressure = parseInt(list[j].highpressure);
              pressure.lowpressure = parseInt(list[j].lowpressure);
              pressure.count = count;
              pressure.dupCount = dupCount;
              pressureList.push(pressure);
              // console.log('pressure ' + pressure.lowpressure + ' ' + pressure.highpressure + ', dupCount: ' + pressure.dupCount);
              dupCount++;
            }
          }
        }
          
        from = new Date(from.setDate(from.getDate() + 1))
      }
      // console.log('---------------------------------')
      // console.log(pressureList)
      result.data = pressureList;
      result.ok = true;

    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = ex;
    }

    return result;
  }

  async getGlucoseChart(email: string, year: number, month: number): Promise<glucoseOutputDto> {
    const glucoseList = new Array<glucoseDto>();
    const result = new glucoseOutputDto();
    const entitymanager = getManager();

    var from = new Date(year.toString() + '-' + month.toString().padStart(2,'0') + '-' + '1');
    // from.setHours(9, 0, 0);
    var to = new Date(from);
    to = new Date(to.setMonth(to.getMonth() + 1));

    try {
      const list = await entitymanager.query(
        `SELECT * FROM public.glucose 
        where email = '`+email+`' and to_char(date,'YYYY-MM-DD') like '`+ year + `-` + month.toString().padStart(2,'0') + `%'
        ORDER BY date ASC, hour ASC, minute ASC`
      )
      // console.log(list);
      while (from < to) {
        var count = 0;
        var dupCount = 0;
        

        for (var j = 0; j < list.length; j++) {
          if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) {
            count++;
          }
        }

        for (var j = 0; j < list.length; j++) {
          const glucose = new glucoseDto();
          glucose.date = from;
          glucose.email = email;
          glucose.glucose = 0;
          if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) {
            glucose.glucose = parseInt(list[j].glucose);
            glucose.count = count;
            glucose.dupCount = dupCount;
            glucoseList.push(glucose);
            dupCount++;
          }
        }

        
        from = new Date(from.setDate(from.getDate() + 1))
      }
      // console.log('---------------------------------')
      // console.log(glucoseList)
      result.data = glucoseList;
      result.ok = true;

    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = ex;
    }

    return result;
  }

  async getWeightChart(email: string, year: number, month: number): Promise<weightOutputDto> {
    const weightList = new Array<weightDto>();
    const result = new weightOutputDto();
    const entitymanager = getManager();

    var from = new Date(year.toString() + '-' + month.toString().padStart(2,'0') + '-' + '1');
    var to = new Date(from);
    to = new Date(to.setMonth(to.getMonth() + 1));

    try {
      const list = await entitymanager.query(
        `SELECT * FROM public.weight 
        where email = '`+email+`' and to_char(date,'YYYY-MM-DD') like '`+ year + `-` + month.toString().padStart(2,'0') + `%'
        ORDER BY date ASC, hour ASC, minute ASC`
      )
      // console.log(list);
      while (from < to) {
        
        
        var count = 0;
        var dupCount = 0;

        for (var j = 0; j < list.length; j++) {
          if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) {
            count++;
          }
        }

        for (var j = 0; j < list.length; j++) {
          const weight = new weightDto();
        weight.date = from;
        weight.email = email;
        weight.weight = 0;
          if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) {
            // weight.weight = parseInt(list[j].weight);
            weight.weight = list[j].weight;
            weight.count = count;
            weight.dupCount = dupCount;
            weightList.push(weight);
            dupCount++;
          }
        }
        
        
        from = new Date(from.setDate(from.getDate() + 1))
      }
      // console.log('---------------------------------')
      // console.log(weightList)
      result.data = weightList;
      result.ok = true;

    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = ex;
    }

    return result;
  }

  async getDyslipidemiaChart(email: string, year: number, month: number): Promise<dyslipidemiaOutputDto> {
    const dyslipidemiaList = new Array<dyslipidemiaDto>();
    const result = new dyslipidemiaOutputDto();
    const entitymanager = getManager();

    var from = new Date(year.toString() + '-' + month.toString().padStart(2,'0') + '-' + '1');
    var to = new Date(from);
    to = new Date(to.setMonth(to.getMonth() + 1));

    try {
      const list = await entitymanager.query(
        `SELECT * FROM public.dyslipidemia 
        where email = '`+email+`' and to_char(date,'YYYY-MM-DD') like '`+ year + `-` + month.toString().padStart(2,'0') + `%'
        ORDER BY date ASC, hour ASC, minute ASC`
      )
      // console.log(list);
      while (from < to) {
        
        
        var count = 0;
        var dupCount = 0;

        for (var j = 0; j < list.length; j++) {
          if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) {
            count++;
          }
        }

        for (var j = 0; j < list.length; j++) {
          const dyslipidemia = new dyslipidemiaDto();
        dyslipidemia.date = from;
        dyslipidemia.email = email;
          dyslipidemia.cholesterol = 0;
          dyslipidemia.neutralFat = 0;
          dyslipidemia.LDL = 0;
          dyslipidemia.HDL = 0;
          if (from.getFullYear() == list[j].date.getFullYear() && from.getMonth() == list[j].date.getMonth() && from.getDate() == list[j].date.getDate()) {
            dyslipidemia.cholesterol = parseInt(list[j].cholesterol);
            dyslipidemia.neutralFat = parseInt(list[j].neutralFat);
            dyslipidemia.LDL = parseInt(list[j].LDL);
            dyslipidemia.HDL = parseInt(list[j].HDL);
            dyslipidemia.count = count;
            dyslipidemia.dupCount = dupCount;
            dyslipidemiaList.push(dyslipidemia);
            dupCount++;
          }
        }
        
        
        from = new Date(from.setDate(from.getDate() + 1))
      }
      // console.log('---------------------------------')
      // console.log(dyslipidemiaList)
      result.data = dyslipidemiaList;
      result.ok = true;

    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = ex;
    }

    return result;
  }
}