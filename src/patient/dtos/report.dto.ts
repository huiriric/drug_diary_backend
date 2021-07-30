import { ApiProperty } from '@nestjs/swagger';
import { CoreOutput } from 'src/common/dtos/output.dto';
// import { Exclude } from 'class-transformer';

export class ReportDto {

    @ApiProperty({ type: Number, description: '키(단위 cm)' })
    height:number;

    @ApiProperty({ type: Number, description: '몸무게(단위 kg)' })
    weight:number;

    @ApiProperty({ type: String, description: '받은 수술 종류' })
    operationKind:string;

    @ApiProperty({ type: Date, description: '수술한 날짜' })
    operationDay:Date;

    @ApiProperty({ type: String, description: '수술한 병원' })
    hospital:string;

    @ApiProperty({ type: Number, description: '암 전이 상태(ex 1기, 2기, 3기 ...)'})
    metastasis:number;

    @ApiProperty({ type: Number, description: '항암 치료 1: 치료중, 2:치료완료, 3:해당없음'})
    anticancer:number;

    @ApiProperty({ type: Number, description: '방사선 치료 1: 치료중, 2:치료완료, 3:해당없음'})
    radiation:number;

    @ApiProperty({ type: String, description: '기저 질환: 고혈압, 이상지질혈증, 당뇨병, 신장질환, 심부전, 심근경색, 기타, 해당없음'})
    disease:string;
    
    @ApiProperty({ type: Number, description: '문진 질문: 식사량 감소'})
    mealDecreasing:number;

    @ApiProperty({ type: Number, description: '문진 질문: 체중 감소'})
    loseWeight:number;

    @ApiProperty({ type: Number, description: '문진 질문: 외출 가능 여부'})
    outingOK:number;

    @ApiProperty({ type: Number, description: '문진 질문: 심각한 통증 및 질환'})
    severePain:number;

    @ApiProperty({ type: Number, description: '문진 질문: 신경정신과 약 복용'})
    medicineMentalIllness:number;

    @ApiProperty({ type: Number, description: '문진 질문: 식사 준비자'})
    mealPreparing:number;

    @ApiProperty({ type: Number, description: 'PatientId (Foreign Key)'})
    patientId:number;
}
