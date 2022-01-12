import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CoreOutput } from '../common/dtos/output.dto';
import { PatientDto, PatientSignUpDto } from './dtos/patient.dto';
import Patient, { PatientInfo } from './entities/patient.entity';
import Medicine from 'src/report/entities/medicine.entity';
import Symptom from 'src/report/entities/symptom.entity';
import { getRepository, Repository } from 'typeorm';
import {
  PatientAddOutputDto,
  PatientListOutputDto,
  PatientOutputDto,
} from './dtos/patient.output.dto';
import { MedicineDto } from '../report/dtos/medicine.dto';

import { SymptomDto } from 'src/report/dtos/symptom.dto';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient) private readonly patients: Repository<Patient>,
    @InjectRepository(PatientInfo)
    private readonly patientInfo: Repository<PatientInfo>,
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

  async signUp(signUpData: PatientSignUpDto): Promise<CoreOutput> {
    const result = new CoreOutput();

    try {
      this.patientInfo.save(signUpData);
      result.ok = true;
    } catch (ex) {
      console.log(ex);
      result.ok = false;
      result.error = 'sign up 하는 도중 오류가 발생했습니다.';
    }

    return result;
  }
}
