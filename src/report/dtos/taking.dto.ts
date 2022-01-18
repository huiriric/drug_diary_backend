import { ApiProperty } from '@nestjs/swagger';

export class TakingDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: String, description: '복용 내용' })
  taking: string;

  @ApiProperty({ type: Date, description: '복용 날짜' })
  date: Date;

  @ApiProperty({ type: Number, description: '주기' })
  cycle: number;

  @ApiProperty({ type: String, description: '메모' })
  memo: string;
}
