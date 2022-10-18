import { ApiProperty } from '@nestjs/swagger';
import { CoreOutput } from 'src/common/dtos/output.dto';
import { PatientInfo } from '../entities/patient.entity';
import { NotifyDto, PatientDto, PatientInputDto } from './patient.dto';
// import { ReportDto } from '../../report/dtos/medicine.dto';

export class PatientOutputDto extends CoreOutput {
  @ApiProperty({ type: PatientDto, description: '환자(리포터)' })
  patient: PatientDto;
}

export class PatientAddOutputDto extends CoreOutput {
  @ApiProperty({
    type: Number,
    description: '환자(리포터) 추가 시, 환자 ID Return',
  })
  patientId: number | null;
}

export class ReportAddOutputDto extends CoreOutput {
  @ApiProperty({
    type: Number,
    description: '리포트 추가 시, 리포트 ID Return',
  })
  reportId: number | null;
}

export class PatientListOutputDto extends CoreOutput {
  @ApiProperty({ type: [PatientDto], description: '환자(리포터) 리스트' })
  patientList: Array<PatientDto>;
}

export class patientSignupOutputDto extends CoreOutput {
  @ApiProperty({ type: PatientInfo, description: '환자 가입 정보' })
  patientInfo: PatientInfo;
}

export class PatientLoginOutputDto extends CoreOutput {
  @ApiProperty({ type: PatientInfo, description: '환자 정보' })
  patientInfo: PatientInfo;
}

export class PatientInputOutputDto extends CoreOutput {
  @ApiProperty({ type: PatientInfo, description: '환자 기본 정보 입력' })
  patientInfo: PatientInputDto;
}

export class PatientFindEmailOutputDto extends CoreOutput {
  @ApiProperty({ type: String, description: '환자 이메일' })
  email: string;
}

export class NotifyListOutputDto extends CoreOutput {
  @ApiProperty({ type: [NotifyDto], description: '공지 리스트' })
  list: NotifyDto[];
}

// export class ReportListOutputDto extends CoreOutput{
//     @ApiProperty({ type: [ReportDto], description: '리포트 리스트 아웃풋' })
//     reportList:Array<ReportDto>;
// }

// export class ReportOutputDto extends CoreOutput{
//     @ApiProperty({ type: ReportDto, description: '리포트 아웃풋' })
//     report:ReportDto;
// }

// export class PatientDetailOutputDto extends CoreOutput{
//     @ApiProperty({ type: PatientDto, description: '환자' })
//     patient:PatientDto;

//     @ApiProperty({ type: [Treatment], description: '진료일리스트' })
//     treatmentList:Array<Treatment>;

//     @ApiProperty({ type: [UnusualMemo], description: '특이사항리스트' })
//     unusualMemoList:Array<UnusualMemo>;
// }
