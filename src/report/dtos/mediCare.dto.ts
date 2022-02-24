import { ApiProperty } from '@nestjs/swagger';

export class MediCareDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '일정 날짜' })
  date: Date;

  @ApiProperty({ type: String, description: '일정' })
  plan: string;
}

export class getMediDto {
  @ApiProperty({ type: Date, description: '일정 날짜' })
  date: Date;

  @ApiProperty({ type: String, description: '이메일' })
  email: string;
}

export class delMediDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '일정 날짜' })
  date: Date;

  @ApiProperty({ type: String, description: '일정' })
  plan: string;
}
