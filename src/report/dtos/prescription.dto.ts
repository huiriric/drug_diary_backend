import { ApiProperty } from '@nestjs/swagger';

export class prescriptionDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: String, description: '처방 내용' })
  prescription: string;

  @ApiProperty({ type: Date, description: '처방 날짜' })
  data: Date;
}
