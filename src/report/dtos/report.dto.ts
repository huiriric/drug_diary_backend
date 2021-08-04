import { ApiProperty } from '@nestjs/swagger';
import { CoreDto } from 'src/common/dtos/core.dto';
import { CoreOutput } from 'src/common/dtos/output.dto';
import Patient from 'src/patient/entities/patient.entity';
import Medicine from '../entities/medicine.entity';
import Report from '../entities/report.entity';
import Symptom from '../entities/symptom.entity';
// import { Exclude } from 'class-transformer';

export class ReportDto extends CoreDto{

    @ApiProperty({ type: Number, description: '환자(리포터)' })
    patientId: number;

    @ApiProperty({ type: Number, description: '투약(medicine)' })
    medicineId: number;

    @ApiProperty({ type: Number, description: '증상(symptom)' })
    symptomId: number;

}
