import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  getScheduleDto,
  notificationDto,
  ScheduleDto,
} from './dtos/schedule.dto';
import {
  getScheduleOutputDto,
  OCROutputDto,
  ScheduleOutputDto,
} from './dtos/schedule.output.dto';
import Schedule from './entities/schedule.entity';
import * as firebase from 'firebase-admin';
import { ServiceAccount } from 'firebase-admin';
import { CoreOutput } from 'src/common/dtos/output.dto';
import Patient, { PatientInfo } from 'src/patient/entities/patient.entity';
import { Configuration, OpenAIApi } from 'openai';
import { json } from 'express';

@Injectable()
export class ScheduleService {
  constructor(
    @InjectRepository(Schedule) private readonly schedule: Repository<Schedule>,
    @InjectRepository(PatientInfo)
    private readonly patientInfo: Repository<PatientInfo>,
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

  async getOCRresult(prompt: string): Promise<OCROutputDto> {
    const result = new OCROutputDto();

    const configuration = new Configuration({
      apiKey: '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',
    });
    const openai = new OpenAIApi(configuration);

    const completion = await openai.createChatCompletion(
      {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content:
              '내가 주는 내용에서 약 이름만 뽑아서 data = { "list": [] }안에 ,로 구분해서 넣어줘',
          },
          {
            role: 'user',
            content: `조제약 복약안내 (다음내방일: 2015-11-07(토) )
·환자정보: (만41세/여) ·조제약사: 심재문
·교부번호: · 조제일자:
201511040 2015-11-04
·병원정보: 약품사진 약품명 복약안내(투약량 / 회수 / 입수) 주의사항
알비스정 [기타 궤양치료제 ] 1정씩3회3일분 ←
원형의 백색 위산분비 억제 및 밀폐용기, 실온보관
필름코팅정제 점막보호,헬리코박터피미로리억제: 위... 연비발생 어지러움
모티리톤정 [소화제] 1정씩3회3일부
분홍색의 타원형 위배출촉진, 위 순유 장애 개선. 위 팽창 김별용(30°C)보관
필름코팅정 통증 억제의 삼중 효과를 통해 위장...
포리부틴점 [위장운동조절 및 진경제] 1점씩3회3일분
백색의 원형 정제 진경제: 대장의 경련 밀폐용기 변비, 냄새
메디락디에스장용셀[정장제] 1캡슐씩3회3일분
황백색분말이 함유된 복합 유산균제제로 장내세균증을 정상화 기밀용기
상-특색,하-백색의 장내세균총 이상에 의한 정장, 변비, 붉은... 실온(1~30°C)보관
세토펜이알서방정 [기타 진동제 ] 1정씩3회3일분
백색의 장방향 해명, 진통제 밀폐용기,
필름코팅정제 실온(1-30°C)보관 간에부담율 음주덮치`,
          },
          {
            role: 'assistant',
            content:
              'data = { "list": ["알비스정", "모티리톤정", "포리부틴정", "메디락디에스장용캅셀", "세토펜이알서방정"] }',
          },
          { role: 'user', content: prompt },
        ],
        temperature: 0,
        top_p: 1,
        max_tokens: 2048,
      },
      { timeout: 90000 },
    );

    // console.log(completion.data.choices[0].message.content);

    // 약 일일 복용량 gpt에 물어보기
    // console.log(JSON.parse(completion.data.choices[0].message.content.split('data = ')[1]))
    // console.log(JSON.parse(completion.data.choices[0].message.content.split('data = ')[1])['list'])
    result.list = JSON.parse(
      completion.data.choices[0].message.content.split('data = ')[1],
    )['list'];
    result.ok = true;

    return result;
  }
}
