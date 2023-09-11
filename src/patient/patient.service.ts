import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CoreOutput } from '../common/dtos/output.dto';
import {
  KakaoCheckDto,
  NotifyDto,
  patientChangePassDto,
  PatientDto,
  PatientFindEmailDto,
  PatientFindPassDto,
  PatientInfoDto,
  PatientInputDto,
  PatientLoginDto,
  PatientSignUpDto,
  tokenLoginDto,
  withdrawDto,
} from './dtos/patient.dto';
import Patient, { PatientInfo, Notify } from './entities/patient.entity';
import { Repository } from 'typeorm';
import {
  NotifyListOutputDto,
  PatientAddOutputDto,
  PatientFindEmailOutputDto,
  PatientInputOutputDto,
  PatientLoginOutputDto,
  PatientOutputDto,
  patientSignupOutputDto,
} from './dtos/patient.output.dto';
import { MailService } from 'src/mail/mail.service';
// import {
//   diaryListOutputDto,
//   diaryOutputDto,
// } from 'src/report/dtos/diaryoutput.dto';
import Report from 'src/report/entities/report.entity';
import Medicine from 'src/report/entities/medicine.entity';
import Symptom from 'src/report/entities/symptom.entity';
import { OneReportOutputDto } from 'src/report/dtos/reportoutput.dto';
import { MedicineDto } from 'src/report/dtos/medicine.dto';
import { SymptomDto } from 'src/report/dtos/symptom.dto';
import {
  delMediDto,
  getMediDto,
  MediCareDto,
} from 'src/report/dtos/mediCare.dto';
import MediCare from 'src/report/entities/mediCare.entity';
import { MediCareOutputDto } from 'src/report/dtos/mediCareOutput.dto';
import Schedule from 'src/schedule/entities/schedule.entity';
import { sign } from 'crypto';
import { diaryListOutputDto, diaryOutputDto } from 'src/report/dtos/diaryoutput.dto';
import { weightDto } from 'src/diary/dtos/diary.dto';
import Weight from 'src/diary/entities/weight.entity';
import Dyslipidemia from 'src/diary/entities/dyslipidemia.entity';
import Glucose from 'src/diary/entities/glucose.entity';
import Pressure from 'src/diary/entities/pressure.entity';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient) private readonly patients: Repository<Patient>,
    @InjectRepository(PatientInfo)
    private readonly patientInfo: Repository<PatientInfo>,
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
    @InjectRepository(Weight) private readonly weight: Repository<Weight>,
    @InjectRepository(Dyslipidemia) private readonly dyslipidemia: Repository<Dyslipidemia>,
    @InjectRepository(Glucose) private readonly glucose: Repository<Glucose>,
    @InjectRepository(Pressure) private readonly pressure: Repository<Pressure>,

    private mailService: MailService,
  ) { }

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
        result.error = result.patientInfo.email + ' 로그인 되었습니다.';
        password.token = patientData.token;
        await this.patientInfo.save(password);
        console.log(result.error);
      }
    }
    return result;
  }

  async logout(id: number): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      var user = await this.patientInfo.findOne({
        id: id
      });
      if (user) {
        user.token = null;
        await this.patientInfo.save(user);
        result.ok = true;
      } else {
        result.ok = false;
      }
      
    } catch (ex) {
      console.log(ex);
      result.error = '로그아웃 도중 오류가 발생했습니다.'
      result.ok = false;
    }
    return result;
  }

  async tokenLogin(token: tokenLoginDto): Promise<PatientLoginOutputDto> {
    const result = new PatientLoginOutputDto();

    try {
      const exist = await this.patientInfo.findOne({
        token: token.token
      });
      if (exist) {
        result.patientInfo = exist;
        result.ok = true;
      } else {
        result.ok = false;
        result.error = '해당 토큰에 연결된 사용자 정보가 없습니다.'
      }
    } catch (error) {
      console.log(error)
      result.ok = false;
      result.error = '토근 로그인 중 오류가 발생했습니다.'
    }
    return result;
  }

  async signUp(signUpData: PatientSignUpDto): Promise<patientSignupOutputDto> {
    const result = new patientSignupOutputDto();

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
        result.patientInfo = await this.patientInfo.findOne({
          email: signUpData.email,
        });
      }
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = 'sign up 하는 도중 오류가 발생했습니다.';
    }

    return result;
  }

  async kakaoSignCheck(signUpData: KakaoCheckDto): Promise<patientSignupOutputDto> {
    const result = new patientSignupOutputDto();
    /*
    if 이미 있는 아이디
      if kakao id가 없으면
        kakao id 추가
        result.ok = false;
      else
        result.error = '이미 존재하는 이메일 주소입니다.';
        result.ok = false;
      프론트에서 로그인 진행
    else
      result.ok = true
      result.patientInfo
      프론트에서 새로 가입
    
    return result
    */
    
    console.log(signUpData);
    
    try {
      const exist = await this.patientInfo.findOne({
        email: signUpData.email
      })
      if (exist) {
        if (exist.kakaoId) {
          result.error = '이미 존재하는 이메일 주소입니다.'
          console.log('이미 존재하는 카카오 계정');
          exist.token = signUpData.token;
          await this.patientInfo.save(exist);
        } else {
          console.log(signUpData.token);
          exist.kakaoId = signUpData.kakaoId;
          exist.token = signUpData.token;
          await this.patientInfo.save(exist);
          result.error = '카카오 ID가 추가되었습니다.'
          console.log('이미 존재하는 계정에 카카오 ID 추가')
        }
        //로그인 진행
        result.ok = false;
        result.patientInfo = exist;

      } else {
        // const user = await this.patientInfo.save(signUpData);
        // result.patientInfo = user;
        result.ok = true;
      }
    } catch (e) {
      console.log(e)
    }

    return result;
  }

  async kakaoSignup(signupData: KakaoCheckDto): Promise<patientSignupOutputDto> {
    const result = new patientSignupOutputDto();

    try {
      var signup = await this.patientInfo.save(signupData);
      result.patientInfo = signup;
      result.ok = true;
      console.log(signup)
    } catch (e) {
      console.log(e)
      result.ok = false;

    }
    return result;
  }

  async patientInput(inputData: PatientInputDto): Promise<PatientInputOutputDto> {
    const result = new PatientInputOutputDto();
    const weightRecord = new weightDto();
    const today = new Date();
    

    try {
      const exist = await this.patientInfo.findOne({
        email: inputData.email
      });
      if (exist) {
        exist.birthYear = inputData.birthYear
        exist.birthMonth = inputData.birthMonth
        exist.birthDay = inputData.birthDay
        exist.height = inputData.height
        exist.weight = inputData.weight
        exist.gender = inputData.gender
        exist.currentDisease = inputData.currentDisease
        exist.highpress = inputData.highpress
        exist.diabetes = inputData.diabetes
        exist.lipidemia = inputData.lipidemia
      }
      await this.patientInfo.save(exist);

      // 기록에 저장
      weightRecord.email = exist.email;
      weightRecord.date = new Date(today.getFullYear(), today.getMonth(), today.getDate(),9)
      weightRecord.hour = today.getHours();
      weightRecord.minute = today.getMinutes();
      weightRecord.weight = exist.weight;
      weightRecord.memo = null;
      await this.weight.save(weightRecord);

      result.ok = true;
      result.patientInfo = exist;

    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = '기본 정보를 저장하던 도중 오류가 발생했습니다.'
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

      // console.log(list);
      result.list = list;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = '보고관리 리스트를 받아오는 도중 오류가 발생했습니다.';
      console.log(ex);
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
        list.sort((a, b) => b.date.getTime() - a.date.getTime());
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
    // console.log('withdraw: ' + withdraw);
    // console.log('email: ' + email);
    try {
      const pi = await this.patientInfo.delete({
        email: email,
      });
      const sc = await this.schedule.delete({
        email: email,
      });
      const w = await this.weight.delete({
        email: email
      })
      const gl = await this.glucose.delete({
        email: email
      })
      const pr = await this.pressure.delete({
        email: email
      })
      const lp = await this.dyslipidemia.delete({
        email: email
      })
      console.log(pi, sc, w, gl, pr, lp);
      result.ok = true;
      console.log('탈퇴가 완료되었습니다.');
    } catch (ex) {
      console.log(ex);
      result.error = '회원 정보 삭제 도중 오류 발생';
      result.ok = false;
    }
    return result;
  }

  async noticheck(info: PatientInfoDto): Promise<PatientLoginOutputDto> {
    const result = new PatientLoginOutputDto();
    try {
      const patientInfo = await this.patientInfo.save({
        id: info.id,
        email: info.email,
        noticheck: true,
      })
      result.ok = true;
      result.patientInfo = patientInfo;
    } catch (ex) {
      result.ok = false;
      result.error = ex;
    }
    return result;
  }

  async noticheckFalse(): Promise<CoreOutput> {
    const result = new CoreOutput();
    try {

      const allPatient = await this.patientInfo.find();
      for (var i = 0; i < allPatient.length; i++) {
        allPatient[i].noticheck = false;
      }
      await this.patientInfo.save(allPatient);
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = ex;
    }
    return result;
  }
}
