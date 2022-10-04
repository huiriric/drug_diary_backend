import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CoreOutput } from '../common/dtos/output.dto';
import {
  NotifyDto,
  patientChangePassDto,
  PatientDto,
  PatientFindEmailDto,
  PatientFindPassDto,
  PatientLoginDto,
  PatientSignUpDto,
  withdrawDto,
} from './dtos/patient.dto';
import Patient, { PatientInfo, Notify } from './entities/patient.entity';
import { Repository } from 'typeorm';
import {
  NotifyListOutputDto,
  PatientAddOutputDto,
  PatientFindEmailOutputDto,
  PatientLoginOutputDto,
} from './dtos/patient.output.dto';
import { MailService } from 'src/mail/mail.service';
import Memo from 'src/report/entities/memo.entity';
import { MemoDto } from 'src/report/dtos/memo.dto';
import {
  diaryListOutputDto,
  diaryOutputDto,
} from 'src/report/dtos/diaryoutput.dto';
import Report from 'src/report/entities/report.entity';
import Medicine from 'src/report/entities/medicine.entity';
import Symptom from 'src/report/entities/symptom.entity';
import { OneReportOutputDto } from 'src/report/dtos/reportoutput.dto';
import { MedicineDto } from 'src/report/dtos/medicine.dto';
import { SymptomDto } from 'src/report/dtos/symptom.dto';
import { MemoOutputDto } from 'src/report/dtos/memo.output.dto';
import {
  delMediDto,
  getMediDto,
  MediCareDto,
} from 'src/report/dtos/mediCare.dto';
import MediCare from 'src/report/entities/mediCare.entity';
import { MediCareOutputDto } from 'src/report/dtos/mediCareOutput.dto';
import Schedule from 'src/schedule/entities/schedule.entity';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient) private readonly patients: Repository<Patient>,
    @InjectRepository(PatientInfo)
    private readonly patientInfo: Repository<PatientInfo>,
    @InjectRepository(Memo)
    private readonly memo: Repository<Memo>,
    @InjectRepository(Report)
    private readonly report: Repository<Report>,
    @InjectRepository(Notify)
    private readonly notify: Repository<Notify>,
    @InjectRepository(Medicine)
    private readonly medicine: Repository<Medicine>,
    @InjectRepository(Symptom)
    private readonly symptom: Repository<Symptom>,
    @InjectRepository(MediCare)
    private readonly mediCare: Repository<MediCare>,
    @InjectRepository(Schedule) private readonly schedule: Repository<Schedule>,

    private mailService: MailService,
  ) {}

  async addPatient(patient: PatientDto): Promise<PatientAddOutputDto> {
    const result = new PatientAddOutputDto();
    try {
      const savedPatient = await this.patients.save(patient);
      result.patientId = savedPatient.id;
      result.ok = true;
    } catch (ex) {
      console.log(ex);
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

  async changePass(changeData: patientChangePassDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      const exist = await this.patientInfo.findOne({
        email: changeData.email,
        password: changeData.prepass,
      });

      if (!exist) {
        result.ok = false;
        result.error = '기존 비밀번호가 일치하지 않습니다.';
      } else {
        exist.password = changeData.changepass;
        await this.patientInfo.save(exist);
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '비밀번호를 변경하는 도중 오류가 발생했습니다.';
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
      console.log(memoData);
      await this.memo.save(memoData);
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '메모 작성중 오류가 발생했습니다.';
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
        .orderBy('id', 'DESC')
        .orderBy('date', 'DESC')
        .getMany();
      for (const i of query) {
        const row = new diaryOutputDto();
        row.title = i.date;
        console.log(i.date);
        row.content = `${!i.disease ? '' : '질병: ' + i.disease + ', '}${
          !i.symptom ? '' : '증상: ' + i.symptom + ', '
        }${!i.hospital ? '' : '병원: ' + i.hospital + ', '}${
          !i.taking ? '' : '복용약: ' + i.taking + ', '
        }${i.cycle == 0 || !i.cycle ? '' : '주기: ' + i.cycle}${
          i.cycle == 0 || !i.cycle ? '' : i.unit + ' '
        }${!i.memo ? '' : '메모: ' + i.memo}`;
        row.id = i.id;
        row.ismemo = true;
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

        let medName = '';
        for (const i of query.medicine) {
          const med = await this.medicine
            .createQueryBuilder('Medicine')
            .where({
              id: i,
            })
            .orderBy('id', 'DESC')
            .getOne();
          if (med.name != 'null') {
            console.log(med.name, med.name);
            medName += med.name + ', ';
          }
        }

        let symptomName = '';
        for (const i of query.symptom) {
          const symp = await this.symptom
            .createQueryBuilder('Symptom')
            .where({
              id: i,
            })
            .orderBy('id', 'DESC')
            .getOne();
          if (symp != null && symp.name != 'null') {
            symptomName += symp.name + ', ';
          }
        }

        const row = new diaryOutputDto();
        row.title = query.createdAt;
        row.content = `부작용 보고\n의약품: ${medName}부작용: ${symptomName}`;
        row.id = i;
        row.ismemo = false;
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
        .orderBy('id', 'DESC')
        .orderBy('date', 'DESC')
        .getMany();
      for (const i of record) {
        const row = new diaryOutputDto();
        row.title = i.date;
        console.log(i.date);
        row.content = `${!i.disease ? '' : '질병: ' + i.disease + ', '}${
          !i.symptom ? '' : '증상: ' + i.symptom + ', '
        }${!i.hospital ? '' : '병원: ' + i.hospital + ', '}${
          !i.taking ? '' : '복용약: ' + i.taking + ', '
        }${i.cycle == 0 || !i.cycle ? '' : '주기: ' + i.cycle}${
          i.cycle == 0 || !i.cycle ? '' : i.unit + ' '
        }${!i.memo ? '' : '메모: ' + i.memo}`;

        row.id = i.id;
        row.ismemo = true;
        // console.log(row);
        list.push(row);
      }

      //report

      const patientlist = await this.patients
        .createQueryBuilder('Patient')
        .where({
          email: email,
        })
        .getMany();

      // console.log(patientlist);

      const idList = [];
      for (const i of patientlist) {
        idList.push(i.id);
      }
      idList.sort((a, b) => b - a);

      // console.log(`idList: ${idList}`);

      for (const i of idList) {
        const query = await this.report
          .createQueryBuilder('Report')
          .where({
            patient: i,
          })
          .orderBy('id', 'ASC')
          .getOne();

        let medName = '';
        for (const i of query.medicine) {
          const med = await this.medicine
            .createQueryBuilder('Medicine')
            .where({
              id: i,
            })
            .orderBy('id', 'DESC')
            .getOne();
          if (med.name != 'null') {
            console.log(med.name, med.name);
            medName += med.name + ', ';
          }
        }

        let symptomName = '';
        for (const i of query.symptom) {
          const symp = await this.symptom
            .createQueryBuilder('Symptom')
            .where({
              id: i,
            })
            .orderBy('id', 'DESC')
            .getOne();
          if (symp != null && symp.name != 'null') {
            symptomName += symp.name + ', ';
          }
        }

        const row = new diaryOutputDto();
        row.title = query.createdAt;
        row.content = `부작용 보고\n의약품: ${medName}부작용: ${symptomName}`;
        row.id = i;
        row.ismemo = false;
        list.push(row);
      }

      list.sort((a, b) => {
        return b.title.getTime() - a.title.getTime();
      });

      // console.log(list);

      result.ok = true;
      result.list = list;
    } catch (ex) {
      console.log(ex);
      result.error = '전체 diary data를 가져오는 도중 오류가 발생했습니다.';
      result.ok = false;
    }

    return result;
  }

  async getOneMemo(id: number): Promise<MemoOutputDto> {
    const result = new MemoOutputDto();

    try {
      const memo = await this.memo.findOne({
        id: id,
      });

      result.memo = memo;
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.error = '메모 정보를 가져오는 도중 오류가 발생했습니다.';
      result.ok = false;
    }

    return result;
  }

  async getOneReport(id: number): Promise<OneReportOutputDto> {
    const result = new OneReportOutputDto();
    const medList = new Array<MedicineDto>();
    const sympList = new Array<SymptomDto>();

    try {
      const report = await this.report.findOne({
        patient: id,
      });

      for (const i of report.medicine) {
        if (i) {
          const med = await this.medicine.findOne({
            id: i,
          });

          medList.push(med);
        }
      }

      for (const i of report.symptom) {
        if (i) {
          const symp = await this.symptom.findOne({
            id: i,
          });

          sympList.push(symp);
        }
      }

      const patient = await this.patients.findOne({
        id: id,
      });

      result.MedicineRetaking = patient.MedicineRetaking;
      result.sideEffectRetaking = patient.sideEffectRetaking;
      result.whetherSideEffect = patient.whetherSideEffect;

      // console.log(medList);
      // console.log(sympList);

      result.medicineInfo = medList;
      result.symptomInfo = sympList;
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.error = '리포트 정보를 가져오는 도중 오류가 발생했습니다.';
      result.ok = false;
    }

    return result;
  }

  async getNotify(): Promise<NotifyListOutputDto> {
    const result = new NotifyListOutputDto();

    try {
      const exist = await this.notify.find();
      const list = new Array<NotifyDto>();

      if (exist) {
        for (const i of exist) {
          const row = new NotifyDto();
          row.date = i.createdAt;
          row.title = i.title;
          row.content = i.content;

          list.push(row);
        }

        result.list = list;
        result.ok = true;
      } else {
        result.ok = false;
        result.error = '공지 사항이 없습니다.';
      }
    } catch (ex) {
      console.log(ex);
      result.error = '공지 사항을 가져오는 도중 오류가 발생했습니다.';
      result.ok = false;
    }

    return result;
  }

  async saveMediCare(mediCareData: MediCareDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      if (mediCareData) {
        await this.mediCare.save(mediCareData);
        console.log(mediCareData);
        result.ok = true;
      }
    } catch (ex) {
      console.log(ex);
      result.error = '복약관리 저장하는 도중 오류가 발생했습니다.';
      result.ok = false;
    }

    return result;
  }

  async getMediCare(email: string): Promise<MediCareOutputDto> {
    const result = new MediCareOutputDto();

    try {
      const list = await this.mediCare.find({
        email: email,
      });

      result.list = list;
      result.ok = true;
      console.log(list);
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '복약관리 정보를 가져오는 도중 오류가 발생했습니다.';
    }

    return result;
  }

  async deleteMediCare(delMediData: delMediDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      await this.mediCare.delete({
        email: delMediData.email,
        date: delMediData.date,
        plan: delMediData.plan,
      });
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.error = ex;
      result.ok = false;
    }

    return result;
  }

  async withdraw(withdraw: withdrawDto): Promise<CoreOutput> {
    const result = new CoreOutput();
    const email = withdraw.email
    console.log('withdraw: ' + withdraw);
    console.log('email: ' + email);
    try {
      await this.patientInfo.delete({
        email: email,
      });
      // 
      await this.mediCare.delete({
        email: email
      });
      await this.memo.delete({
        email: email,
      });
      await this.patients.delete({
        email: email,
      });
      await this.schedule.delete({
        email: email,
      });
      result.ok = true;
      console.log('탈퇴가 완료되었습니다.');
    } catch (ex) {
      result.error = '회원 정보 삭제 도중 오류 발생';
      result.ok = false;
    }
    return result;
  }
}
