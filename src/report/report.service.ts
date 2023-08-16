import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CoreOutput } from '../common/dtos/output.dto';

import Medicine from 'src/report/entities/medicine.entity';
import Symptom from 'src/report/entities/symptom.entity';
import { getRepository, Like, Repository } from 'typeorm';
import { MedicineDto } from './dtos/medicine.dto';
import { SymptomDto } from 'src/report/dtos/symptom.dto';
import {
  MedicineAddOutputDto,
  MedicineListOutputDto,
  MedicineOutputDto,
  SymptomAddOutputDto,
  SymptomListOutputDto,
} from './dtos/reportoutput.dto';
import { ReportDto } from './dtos/report.dto';
import Report from './entities/report.entity';
import Patient from 'src/patient/entities/patient.entity';
import { ScheduleDto } from '../schedule/dtos/schedule.dto';
import Schedule from '../schedule/entities/schedule.entity';
import { medraListDto } from 'src/report/dtos/medra.dto';
import { MedraCode } from 'src/report/entities/medra.entity';

@Injectable()
export class ReportService {
  constructor(
    @InjectRepository(Medicine)
    private readonly medicines: Repository<Medicine>,
    @InjectRepository(Symptom) private readonly symptoms: Repository<Symptom>,
    @InjectRepository(Report) private readonly reports: Repository<Report>,
    @InjectRepository(Patient) private readonly patients: Repository<Patient>,
    @InjectRepository(MedraCode) private readonly medraCode: Repository<MedraCode>,
  ) { }

  async addMedicine(medicine: MedicineDto): Promise<MedicineAddOutputDto> {
    const result = new MedicineAddOutputDto();
    try {
      const transactionResult = await this.medicines.save(medicine);
      result.medicineId = transactionResult.id;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = ex;
    }
    return result;
  }

  async addSymptom(symptom: SymptomDto): Promise<SymptomAddOutputDto> {
    const result = new SymptomAddOutputDto();
    try {
      const transactionResult = await this.symptoms.save(symptom);
      result.symptomId = transactionResult.id;
      result.ok = true;
    } catch (ex) {
      result.ok = false;
      result.error = ex;
    }
    return result;
  }

  async addReport(report: ReportDto): Promise<CoreOutput> {
    const result = new CoreOutput();
    try {
      const rp = await this.reports.save(report);
      result.ok = true;
    } catch (ex) {
      console.log('ex >> ', ex);
      result.ok = false;
      result.error = ex;
    }
    return result;
  }

  async getAllMedicines(): Promise<MedicineListOutputDto> {
    const result = new MedicineListOutputDto();
    try {
      const medicineList = await this.medicines.find();
      result.medicineList = medicineList;
      result.ok = true;
    } catch (ex) {
      result.error = ex + '';
      result.ok = false;
    }
    return result;
  }

  async getMedicinesByReportId(reportId): Promise<MedicineListOutputDto> {
    console.log(' reportId > ', reportId);
    const result = new MedicineListOutputDto();
    try {
      const report = await this.reports.findOne(reportId);
      const medicineList = await this.medicines.findByIds(report.medicine);
      result.medicineList = medicineList;
      result.ok = true;
    } catch (ex) {
      console.log(' ex>> ', ex);
      result.ok = false;
      result.error = ex;
    }
    return result;
  }

  async getSymptomsByReportId(reportId): Promise<SymptomListOutputDto> {
    const result = new SymptomListOutputDto();
    try {
      const report = await this.reports.findOne(reportId);
      const symtomList = await this.symptoms.findByIds(report.symptom);
      result.symptomList = symtomList;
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

  // async login(patientLoginDto): Promise<PatientLoginOutputDto>{
  //     const result = new PatientLoginOutputDto();
  //     const patient = await this.patients.findOne({
  //         where:[{mobileNum:patientLoginDto.mobileNum}]
  //     })
  //     if(!patient){
  //         result.ok=false;
  //         result.message="not registered user";
  //     }else{
  //         const password = await this.patients.findOne({
  //             where:[{mobileNum:patientLoginDto.mobileNum, pass:patientLoginDto.pass}]
  //         })
  //         if(!password){
  //             result.ok=false;
  //             result.message="wrong password";
  //         }else{
  //             result.ok=true;
  //             result.message="login okay";
  //         }
  //     }
  //     return result;
  // }

  async searchSymptom(search: string): Promise<medraListDto> {
    const result = new medraListDto();
    var findList = [];
    var words = search.split(' ')
    words.forEach((e) => 
      findList.push({ search: Like('%'+e+'%') })
    )

    try {
      var list = await this.medraCode.find({
        select: ['m_code', 'k_llt'],
        where: findList
      })
      result.list = list;
      console.log(result.list)
    } catch (e) {
      console.log(e)
      result.ok = false;
      result.error = '증상을 검색하던 도중 오류가 발생했습니다'
    }
    return result;
  }
}
