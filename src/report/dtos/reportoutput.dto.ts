import { ApiProperty } from '@nestjs/swagger';
import { CoreOutput } from 'src/common/dtos/output.dto';
import { MedicineDto } from './medicine.dto';
import { SymptomDto } from './symptom.dto';

// import { ReportDto } from '../../report/dtos/medicine.dto';
export class MedicineOutputDto extends CoreOutput {
  @ApiProperty({ type: MedicineDto, description: '투약(medicine) 정보' })
  medicine: MedicineDto;
}

export class MedicineListOutputDto extends CoreOutput {
  @ApiProperty({
    type: [MedicineDto],
    description: '투약 정보(medicine) 리스트',
  })
  medicineList: Array<MedicineDto>;
}

export class SymptomOutputDto extends CoreOutput {
  @ApiProperty({ type: SymptomDto, description: '증상(symptom) 정보' })
  symptom: SymptomDto;
}

export class SymptomListOutputDto extends CoreOutput {
  @ApiProperty({ type: [SymptomDto], description: '증상(symptom) 정보 리스트' })
  symptomList: Array<SymptomDto>;
}

export class MedicineAddOutputDto extends CoreOutput {
  @ApiProperty({
    type: Number,
    description: '투약 정보 추가 시, 투약 ID(medicineId) Return',
  })
  medicineId: number | null;
}

export class SymptomAddOutputDto extends CoreOutput {
  @ApiProperty({
    type: Number,
    description: '증상 정보 추가 시, 증상 ID(symptomId) Return',
  })
  symptomId: number | null;
}

export class ReportAddOutputDto extends CoreOutput {
  @ApiProperty({
    type: Number,
    description: '리포트 추가 시, 리포트 ID(reportId) Return',
  })
  reportId: number | null;
}

export class OneReportOutputDto extends CoreOutput {
  @ApiProperty({
    type: [MedicineDto],
    description: '복용약 정보',
  })
  medicineInfo: MedicineDto[];

  @ApiProperty({
    type: [SymptomDto],
    description: '부작용 정보',
  })
  symptomInfo: SymptomDto[];

  @ApiProperty({
    type: String,
    description: '재투여 의약품',
  })
  MedicineRetaking: string;

  @ApiProperty({
    type: String,
    description: '재투여 부작용 증상',
  })
  sideEffectRetaking: string;

  @ApiProperty({
    type: String,
    description: '재투여 부작용 여부',
  })
  whetherSideEffect: number;
}
