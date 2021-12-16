import { ApiProperty } from '@nestjs/swagger';
import { CoreOutput } from 'src/common/dtos/output.dto';
import Report from '../entities/report.entity';
// import { Exclude } from 'class-transformer';

export class SymptomDto {
  @ApiProperty({ type: String, description: '증상명' })
  name: string;

  @ApiProperty({
    type: Number,
    description:
      '대미지(damage) 1: 사망, 2: 생명 위협, 3:입원, 입원기간 연장, 4:불구, 기능저하, 5: 선천적 기형, 이상 6: 기타 중대한 의학적 상황',
  })
  damage: number;

  @ApiProperty({ type: Date, description: '증상 시작일' })
  symptomStartDay: Date;

  @ApiProperty({
    type: Date,
    description: '증상 기간 ex) 12h(12시간), 3d(3일), 2w(2주), 1m(1달)',
  }) // ex) 12h(12시간), 3d(3일), 2w(2주), 1m(1달)
  symptomTerm: string;

  // @Column({nullable:true})
  // takingEndDay:Date;

  @ApiProperty({ type: Date, description: '최초 증상 인지일' })
  firstNoticeDay: Date;

  @ApiProperty({
    type: String,
    description:
      '회복, 회복 중, 회복되지 않았음, 회복했지만 후유증 있음, 사망, 알려지지 않음',
  })
  progress: string;

  @ApiProperty({ type: Report, description: '리포트 아이디(Foreign Key)' })
  report: Report;

  @ApiProperty({ type: String, description: '증상 코드' })
  code: string;
}
