import { ApiProperty } from '@nestjs/swagger';

export class MemoDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: String, description: '질병' })
  disease: string;

  @ApiProperty({ type: String, description: '병원명' })
  hospital: string;

  @ApiProperty({ type: String, description: '메모' })
  memo: string;

  @ApiProperty({ type: Date, description: '기록 날짜' })
  data: Date;
}
