import { ApiProperty } from '@nestjs/swagger';
import { CoreDto } from 'src/common/dtos/core.dto';
import { CoreOutput } from 'src/common/dtos/output.dto';
import { Double } from 'typeorm';
import { PatientInfo } from '../entities/patient.entity';
// import { Exclude } from 'class-transformer';

export class PatientDto {
  @ApiProperty({ type: String, description: '환자(리포터) 메일' })
  email: string;

  @ApiProperty({ type: String, description: '생년- 4자리숫자 ex)1985' })
  birthYear: string;

  @ApiProperty({ type: String, description: '성별 남:M, 여:F' })
  gender: string;

  @ApiProperty({ type: Number, description: '신장(cm)' })
  height: number;

  @ApiProperty({ type: Number, description: '체중(kg)' })
  weight: number;

  @ApiProperty({ type: String, description: '현재 앓고 있는 질환' })
  currentDisease: string;

  @ApiProperty({ type: String, description: '과거 복용한 약' })
  pastUsedMedicine: string;

  @ApiProperty({ type: String, description: '과거 발생했던 부작용' })
  pastOccurredSideEffect: string;

  @ApiProperty({ type: String, description: '재투여한 의약품' })
  MedicineRetaking: string;

  @ApiProperty({ type: String, description: '재투여로 인한 부작용' })
  sideEffectRetaking: string;

  @ApiProperty({ type: Number, description: '재투여로 인한 부작용 여부' })
  whetherSideEffect: number;

  @ApiProperty({ type: Number, description: '리포트 아이디(Foreign Key)' })
  report: number;

  // @ApiProperty({ type: String, description: 'Firebase Token' })
  // token: string;
}

export class PatientInfoDto {
  @ApiProperty({ type: Number })
  id: number;
  
  @ApiProperty({ type: String })
  name: string;

  @ApiProperty({ type: String })
  email: string;

  @ApiProperty({ type: String })
  password: string;

  @ApiProperty({ type: String })
  phone: string;

  @ApiProperty({ type: Number })
  birthYear: number;

  @ApiProperty({ type: Number })
  birthMonth: number;

  @ApiProperty({ type: Number })
  birthDay: number;

  @ApiProperty({ type: String })
  gender: string;

  @ApiProperty({ type: Number })
  height: number;

  @ApiProperty({ type: Number })
  weight: number;

  @ApiProperty({ type: Boolean })
  highpress: boolean;

  @ApiProperty({ type: Boolean })
  diabetes: boolean;

  @ApiProperty({ type: Boolean })
  lipidemia: boolean;

  @ApiProperty({ type: String })
  token: string;

  @ApiProperty({ type: Boolean })
  noticheck: boolean;
}

export class PatientSignUpDto {
  @ApiProperty({ type: String, description: '환자 이름' })
  name: string;

  @ApiProperty({ type: String, description: '환자 메일' })
  email: string;

  @ApiProperty({ type: String, description: '비밀번호' })
  password: string;

  @ApiProperty({ type: String, description: '전화번호' })
  phone: string;

  @ApiProperty({ type: String, description: 'Firebase Token' })
  token: string;
}

export class KakaoCheckDto {
  @ApiProperty({ type: String, description: '카카오 메일' })
  email: string;

  @ApiProperty({ type: String, description: '카카오 ID' })
  kakaoId: string;

  @ApiProperty({ type: String, description: 'Firebase Token' })
  token: string;
}

export class PatientInputDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Number, description: '생년' })
  birthYear: number;

  @ApiProperty({ type: Number, description: '생월' })
  birthMonth: number;

  @ApiProperty({ type: Number, description: '생일' })
  birthDay: number;

  @ApiProperty({ type: Number, description: '키' })
  height: number;

  @ApiProperty({ type: Number, description: '몸무게' })
  weight: number;

  @ApiProperty({ type: String, description: '성별' })
  gender: string;

  @ApiProperty({ type: Boolean, description: '고혈압 유무' })
  highpress: boolean;

  @ApiProperty({ type: Boolean, description: '당뇨 유무' })
  diabetes: boolean;

  @ApiProperty({ type: Boolean, description: '이상지질혈증 유무' })
  lipidemia: boolean;

  @ApiProperty({ type: String, description: '현재 질병' })
  currentDisease: string;
}

export class PatientLoginDto {
  @ApiProperty({ type: String, description: '환자(리포터) 메일' })
  email: string;

  @ApiProperty({ type: String, description: '비밀번호' })
  password: string;

  @ApiProperty({ type: String, description: 'Firebase Token' })
  token: string;
}

export class tokenLoginDto {
  @ApiProperty({ type: String, description: 'Firebase Token' })
  token: string;
}

export class PatientFindPassDto {
  @ApiProperty({ type: String, description: '환자(리포터) 메일' })
  email: string;

  @ApiProperty({ type: String, description: '전화번호' })
  phone: string;
}

export class patientChangePassDto {
  @ApiProperty({ type: String, description: '환자(리포터) 메일' })
  email: string;

  @ApiProperty({ type: String, description: '이전 비밀번호' })
  prepass: string;

  @ApiProperty({ type: String, description: '바꿀 비밀번호' })
  changepass: string;
}

export class PatientFindEmailDto {
  @ApiProperty({ type: String, description: '환자(리포터) 이름' })
  name: string;

  @ApiProperty({ type: String, description: '전화번호' })
  phone: string;
}

export class NotifyDto {
  @ApiProperty({ type: Date, description: '공지일' })
  date: Date;

  @ApiProperty({ type: String, description: '공지 제목' })
  title: string;

  @ApiProperty({ type: String, description: '공지 내용' })
  content: string;
}

export class withdrawDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;
}

export class patientEntityDto extends PatientInfo {

}
