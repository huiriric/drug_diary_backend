import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CoreOutput } from '../common/dtos/output.dto';

import Medicine from 'src/report/entities/medicine.entity';
import Symptom from 'src/report/entities/symptom.entity';
import { getRepository, Repository } from 'typeorm';
import { MedicineDto } from './dtos/medicine.dto';
import { SymptomDto } from 'src/report/dtos/symptom.dto';
import { MedicineAddOutputDto, MedicineListOutputDto, MedicineOutputDto, SymptomAddOutputDto, SymptomListOutputDto } from './dtos/reportoutput.dto';
import { ReportDto } from './dtos/report.dto';
import Report from './entities/report.entity';

@Injectable()
export class ReportService {
    constructor(
        @InjectRepository(Medicine) private readonly medicines: Repository<Medicine>,
        @InjectRepository(Symptom) private readonly symptoms: Repository<Symptom>,
        @InjectRepository(Report) private readonly reports: Repository<Report>
    ) { }

    async addMedicine(medicine: MedicineDto): Promise<MedicineAddOutputDto> {
        let result = new MedicineAddOutputDto();
        try {
            let transactionResult = await this.medicines.save(medicine);
            result.medicineId = transactionResult.id;
            result.ok = true;
        } catch (ex) {
            result.ok = false;
            result.error = ex;
        }
        return result;
    }

    async addSymptom(symptom: SymptomDto): Promise<SymptomAddOutputDto> {
        let result = new SymptomAddOutputDto();
        try {
            let transactionResult = await this.symptoms.save(symptom);
            result.symptomId = transactionResult.id;
            result.ok = true;
        } catch (ex) {
            result.ok = false;
            result.error = ex;
        }
        return result;
    }

    
    async addReport(report: ReportDto): Promise<CoreOutput> {
        let result = new CoreOutput();
        try {
            let rp = await this.reports.save(report);
            result.ok = true;
        } catch (ex) {
            console.log("ex >> ", ex);
            result.ok = false;
            result.error = ex;
        }
        return result;
    }

    async getAllMedicines(): Promise<MedicineListOutputDto> {
        let result = new MedicineListOutputDto();
        try {
            let medicineList = await this.medicines.find();
            result.medicineList = medicineList;
            result.ok = true;
        } catch (ex) {
            result.error = ex + "";
            result.ok = false;
        }
        return result;
    }

    async getMedicinesByReportId(reportId): Promise<MedicineListOutputDto> {
        console.log(" reportId > ", reportId);
        const result = new MedicineListOutputDto();
        try {
            let report = await this.reports.findOne(reportId);
            let medicineList = await this.medicines.findByIds(report.medicine);
            result.medicineList = medicineList;
            result.ok = true;
        } catch (ex) {
            console.log(" ex>> ", ex);
            result.ok = false;
            result.error = ex;
        }
        return result;
    }

    async getSymptomsByReportId(reportId): Promise<SymptomListOutputDto> {
        const result = new SymptomListOutputDto();
        try {
            let report = await this.reports.findOne(reportId);
            let symtomList = await this.symptoms.findByIds(report.symptom);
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
}