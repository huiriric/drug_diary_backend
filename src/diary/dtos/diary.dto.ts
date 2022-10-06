import { ApiProperty } from "@nestjs/swagger";
import { Double } from "typeorm";

export class pressureDto {

  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '날짜' })
  date: Date;

  @ApiProperty({ type: Number, description: '시' })
  hour: number;

  @ApiProperty({ type: Number, description: '분' })
  minute: number;

  @ApiProperty({ type: Number, description: '수축기 혈압' })
  highpressure: number;

  @ApiProperty({ type: Number, description: '이완기 혈압' })
  lowpressure: number;

}

export class glucoseDto {

  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '날짜' })
  date: Date;

  @ApiProperty({ type: Number, description: '시' })
  hour: number;

  @ApiProperty({ type: Number, description: '분' })
  minute: number;

  @ApiProperty({ type: String, description: '기록 시기' })
  glucose_value: string;

  @ApiProperty({ type: Number, description: '혈당' })
  glucose: number;
}

export class weightDto {

  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '날짜' })
  date: Date;

  @ApiProperty({ type: Number, description: '시' })
  hour: number;

  @ApiProperty({ type: Number, description: '분' })
  minute: number;

  @ApiProperty({ type: Number, description: '체중' })
  weight: number;
}