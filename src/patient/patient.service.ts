import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CoreOutput } from '../common/dtos/output.dto';
import {
  PatientDto,
  PatientFindEmailDto,
  PatientFindPassDto,
  PatientLoginDto,
  PatientSignUpDto,
} from './dtos/patient.dto';
import Patient, { PatientInfo } from './entities/patient.entity';
import Medicine from 'src/report/entities/medicine.entity';
import Symptom from 'src/report/entities/symptom.entity';
import { getRepository, Repository } from 'typeorm';
import {
  PatientAddOutputDto,
  PatientFindEmailOutputDto,
  PatientListOutputDto,
  PatientLoginOutputDto,
  PatientOutputDto,
} from './dtos/patient.output.dto';
import { MedicineDto } from '../report/dtos/medicine.dto';

import { SymptomDto } from 'src/report/dtos/symptom.dto';
import { MailService } from 'src/mail/mail.service';
import { ReplaySubject } from 'rxjs';
import Memo from 'src/report/entities/memo.entity';
import { TakingDto } from 'src/report/dtos/taking.dto';
import Taking from 'src/report/entities/taking.entity';
import { MemoDto } from 'src/report/dtos/memo.dto';
import {
  diaryListOutputDto,
  diaryOutputDto,
} from 'src/report/dtos/diaryoutput.dto';
import Report from 'src/report/entities/report.entity';
import { ListHeader } from 'nodemailer/lib/mailer';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient) private readonly patients: Repository<Patient>,
    @InjectRepository(PatientInfo)
    private readonly patientInfo: Repository<PatientInfo>,
    @InjectRepository(Memo)
    private readonly memo: Repository<Memo>,
    @InjectRepository(Taking)
    private readonly taking: Repository<Taking>,
    @InjectRepository(Report)
    private readonly report: Repository<Report>,

    private mailService: MailService,
  ) {}

  async addPatient(patient: PatientDto): Promise<PatientAddOutputDto> {
    const result = new PatientAddOutputDto();
    try {
      const savedPatient = await this.patients.save(patient);
      result.patientId = savedPatient.id;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = ex;
    }
    return result;
  }

  // async getAllPatients():Promise<PatientListOutputDto>{
  //     const result = new PatientListOutputDto();
  //     try{
  //         const patientList = await this.patients.find();
  //         result.patientList = patientList;
  //         result.ok = true;
  //     }catch(ex){
  //         result.ok= false;
  //         result.error = ex;
  //     }
  //     return result;
  // }

  // async getPatientByPId(patientId): Promise<PatientOutputDto>{
  //     const result = new PatientOutputDto();
  //     try{
  //         result.patient = await this.patients.findOne({
  //             mobileNum:patientId
  //         });
  //         result.ok = true;
  //     }catch(ex){
  //         result.ok = false;
  //         result.error = ex;
  //     }

  //     return result;
  // }

  async login(patientData: PatientLoginDto): Promise<PatientLoginOutputDto> {
    const result = new PatientLoginOutputDto();
    const patient = await this.patientInfo.findOne({
      where: [{ email: patientData.email }],
    });
    if (!patient) {
      result.ok = false;
      result.error = '존재하지 않는 이메일입니다.';
      console.log(result.error);
    } else {
      const password = await this.patientInfo.findOne({
        where: [{ email: patientData.email, password: patientData.password }],
      });
      if (!password) {
        result.ok = false;
        result.error = '비밀번호가 잘못되었습니다.';
        console.log(result.error);
      } else {
        result.patientInfo = password;
        result.ok = true;
        result.error = '로그인 되었습니다.';
        console.log(result.error);
      }
    }
    return result;
  }

  async signUp(signUpData: PatientSignUpDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      const exist = await this.patientInfo.findOne({
        email: signUpData.email,
      });
      if (exist) {
        result.ok = false;
        result.error = '이미 존재하는 이메일 주소입니다.';
      } else {
        await this.patientInfo.save(signUpData);
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = 'sign up 하는 도중 오류가 발생했습니다.';
    }

    return result;
  }

  async findPass(findPassData: PatientFindPassDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      const email = await this.patientInfo.findOne({
        email: findPassData.email,
      });

      if (email) {
        console.log(email);
        const phone = await this.patientInfo.findOne({
          email: findPassData.email,
          phone: findPassData.phone,
        });
        if (phone) {
          console.log(phone);

          const newPass = String(Math.floor(100000 + Math.random() * 900000));
          console.log(newPass);

          phone.password = newPass;
          await this.patientInfo.save(phone);

          await this.mailService.sendPass(findPassData.email, newPass);

          result.ok = true;
        } else {
          result.ok = false;
          result.error = '핸드폰번호가 정확하지 않습니다.';
        }
      } else {
        result.ok = false;
        result.error = '메일이 정확하지 않습니다.';
      }
    } catch (ex) {
      result.ok = false;
      result.error = '비밀번호를 생성하는 도중 오류가 발생했습니다.';
    }

    return result;
  }

  async findEmail(
    findEmailData: PatientFindEmailDto,
  ): Promise<PatientFindEmailOutputDto> {
    const result = new PatientFindEmailOutputDto();

    try {
      const exist = await this.patientInfo.findOne({
        name: findEmailData.name,
        phone: findEmailData.phone,
      });
      if (exist) {
        console.log(exist);

        const index = exist.email.indexOf('@');
        const blind = exist.email.slice(3, index);
        let star = '';

        for (let index = 0; index < blind.length; index++) {
          star += '*';
        }

        const email = exist.email.replace(blind, star);

        console.log(email);

        result.email = email;

        result.ok = true;
      } else {
        result.ok = false;
        result.error = '기존 가입된 이름 또는 핸드폰 번호가 정확하지 않습니다.';
      }
    } catch (ex) {
      result.ok = false;
      result.error = '이메일을 확인하는 도중 오류가 발생했습니다.';
    }

    return result;
  }

  async saveMemo(memoData: MemoDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      await this.memo.save(memoData);
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '메모 작성중 오류가 발생했습니다.';
    }

    return result;
  }

  async saveTaking(takingData: TakingDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      await this.taking.save(takingData);
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '복용 기록중 오류가 발생했습니다.';
    }

    return result;
  }

  async recordList(email: string): Promise<diaryListOutputDto> {
    const result = new diaryListOutputDto();
    const list = new Array<diaryOutputDto>();
    console.log(email);
    try {
      const query = await this.memo
        .createQueryBuilder('Memo')
        .where({
          email: email,
        })
        .orderBy('date', 'DESC')
        .getMany();
      for (const i of query) {
        const row = new diaryOutputDto();
        row.title = i.date;
        console.log(i.date);
        row.content = `메모\n${i.disease} ${i.hospital} ${i.memo}`;
        console.log(row);
        list.push(row);
      }
      console.log(list);
      result.list = list;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '기록관리 리스트를 받아오는 도중 오류가 발생했습니다.';
      console.log(ex);
    }

    return result;
  }

  async reportList(email: string): Promise<diaryListOutputDto> {
    const result = new diaryListOutputDto();
    const list = new Array<diaryOutputDto>();
    console.log(email);
    try {
      const patientlist = await this.patients
        .createQueryBuilder('Patient')
        .where({
          email: email,
        })
        .getMany();

      console.log(patientlist);

      const idList = [];
      for (const i of patientlist) {
        idList.push(i.id);
      }
      idList.sort((a, b) => b - a);

      console.log(`idList: ${idList}`);

      for (const i of idList) {
        const query = await this.report
          .createQueryBuilder('Report')
          .where({
            patient: i,
          })
          .orderBy('id', 'ASC')
          .getOne();

        const row = new diaryOutputDto();
        row.title = query.createdAt;
        row.content = `부작용 보고`;
        list.push(row);
      }

      console.log(list);
      result.list = list;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '보고관리 리스트를 받아오는 도중 오류가 발생했습니다.';
      console.log(ex);
    }

    return result;
  }

  async takingList(email: string): Promise<diaryListOutputDto> {
    const result = new diaryListOutputDto();
    const list = new Array<diaryOutputDto>();
    console.log(email);
    try {
      const query = await this.taking
        .createQueryBuilder('taking')
        .where({
          email: email,
        })
        .orderBy('date', 'DESC')
        .getMany();
      for (const i of query) {
        const row = new diaryOutputDto();
        row.title = i.date;
        console.log(i.date);
        row.content = `${i.taking} 약 섭취\n${i.cycle} 주기`;
        console.log(row);
        list.push(row);
      }
      console.log(list);
      result.list = list;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '복용관리 리스트를 받아오는 도중 오류가 발생했습니다.';
      console.log(ex);
    }

    return result;
  }

  async diaryList(email: string): Promise<diaryListOutputDto> {
    const result = new diaryListOutputDto();
    const list = new Array<diaryOutputDto>();

    try {
      //record
      const record = await this.memo
        .createQueryBuilder('Memo')
        .where({
          email: email,
        })
        .orderBy('date', 'DESC')
        .getMany();
      for (const i of record) {
        const row = new diaryOutputDto();
        row.title = i.date;
        console.log(i.date);
        row.content = `메모\n${i.disease} ${i.hospital} ${i.memo}`;
        console.log(row);
        list.push(row);
      }

      //report

      const patientlist = await this.patients
        .createQueryBuilder('Patient')
        .where({
          email: email,
        })
        .getMany();

      console.log(patientlist);

      const idList = [];
      for (const i of patientlist) {
        idList.push(i.id);
      }
      idList.sort((a, b) => b - a);

      console.log(`idList: ${idList}`);

      for (const i of idList) {
        const report = await this.report
          .createQueryBuilder('Report')
          .where({
            patient: i,
          })
          .orderBy('id', 'ASC')
          .getOne();

        const row = new diaryOutputDto();
        row.title = report.createdAt;
        row.content = `부작용 보고`;
        list.push(row);
      }

      //taking

      const taking = await this.taking
        .createQueryBuilder('taking')
        .where({
          email: email,
        })
        .orderBy('date', 'DESC')
        .getMany();
      for (const i of taking) {
        const row = new diaryOutputDto();
        row.title = i.date;
        console.log(i.date);
        row.content = `${i.taking} 약 섭취\n${i.cycle} 주기`;
        console.log(row);
        list.push(row);
      }

      // const row = new diaryOutputDto();

      // list.sort(function (a: row, b: row): Date {
      //   return b.title - a.title;
      // });
      // ---------------------------------------------
      // const temp = [];
      // convert dates first
      // for (let i = 0; i < list.length; i++) {
      //   const item = list[i].title;
      //   temp[i] = item;
      // }

      list.sort((a, b) => {
        return b.title.getDate() - a.title.getDate();
      });

      // console.log('Now in DESCENDING order', list);

      console.log(list);

      result.ok = true;
      result.list = list;
    } catch (ex) {
      console.log(ex);
      result.error = '전체 diary data를 가져오는 도중 오류가 발생했습니다.';
      result.ok = false;
    }

    return result;
  }
}
