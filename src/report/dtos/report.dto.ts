import { ApiProperty } from '@nestjs/swagger';
import { CoreDto } from 'src/common/dtos/core.dto';
import { CoreOutput } from 'src/common/dtos/output.dto';
import Patient from 'src/patient/entities/patient.entity';
import Medicine from '../entities/medicine.entity';
import Report from '../entities/report.entity';
import Symptom from '../entities/symptom.entity';
// import { Exclude } from 'class-transformer';

export class ReportDto extends CoreDto{

    @ApiProperty({ type: Patient, description: '환자(리포터)' })
    patient: Patient;

    @ApiProperty({ type: Medicine, description: '투약(medicine)' })
    medicine: Medicine;

    @ApiProperty({ type: Symptom, description: '증상(symptom)' })
    symptom: Symptom;

}
