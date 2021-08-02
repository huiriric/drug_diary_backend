import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CoreOutput } from '../common/dtos/output.dto';
import { PatientDto } from './dtos/patient.dto';
import Patient from './entities/patient.entity';
import { getRepository, Repository } from 'typeorm';
import { PatientAddOutputDto, PatientListOutputDto, PatientOutputDto } from './dtos/patient.output.dto';
import { ReportDto } from './dtos/report.dto';
import { Report } from './entities/report.entity';

@Injectable()
export class PatientService{
    constructor(
        @InjectRepository(Patient) private readonly patients : Repository<Patient>,
        @InjectRepository(Report) private readonly munjins : Repository<Report>
    ){}
    
    async addPatient(patientData: PatientDto): Promise<PatientAddOutputDto>{
        try{
            const exist = await this.patients.findOne({userId:patientData.userId});
            if(exist){
                return {ok:false, patientId:null, error:'already registered id'}
            }

            this.patients.save(patientData);
            return {ok:true, patientId :patientData.id}
        }catch(ex){
            console.log("ex >> ", ex);
            return {ok:false, patientId:null, error:ex};
        }
    }

    async addMunjin(munjinData: ReportDto): Promise<CoreOutput>{
        try{
            await this.munjins.save(munjinData);
            return {ok:true}
        }catch(ex){
            console.log("ex >> ", ex);
            return {ok:false, error:ex};
        }
    }
    
    async getAllPatients():Promise<PatientListOutputDto>{
        const result = new PatientListOutputDto();
        try{
            const patientList = await this.patients.find();
            result.patientList = patientList;
            result.ok = true;
        }catch(ex){
            result.ok= false;
            result.error = ex;
        }
        return result;
    }
    
    async getPatientByPId(patientId): Promise<PatientOutputDto>{
        const result = new PatientOutputDto();
        try{
            result.patient = await this.patients.findOne({
                mobileNum:patientId
            });
            result.ok = true;
        }catch(ex){
            result.ok = false;
            result.error = ex;
        }

        return result;
    }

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
}