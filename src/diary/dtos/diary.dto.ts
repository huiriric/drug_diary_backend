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

  @ApiProperty({ type: String, description: '메모' })
  memo: string;

  // 차트에만 필요

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  count: number;

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  dupCount: number;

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

  @ApiProperty({ type: String, description: '메모' })
  memo: string;

  // 차트에만 필요

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  count: number;

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  dupCount: number;
}

export class glucoseTableDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '날짜' })
  date: Date;
    
  @ApiProperty({ type:Number , description: '아침 식전'})
  bf_break: number
  
  @ApiProperty({ type: Number, description: '아침 식후' })    
  af_break: number
  
  @ApiProperty({ type: Number, description: '점심 식전' })    
  bf_lunch: number
  
  @ApiProperty({ type: Number, description: '점심 식후' })    
  af_lunch: number
  
  @ApiProperty({ type: Number, description: '저녁 식전' })    
  bf_dinner: number
  
  @ApiProperty({ type: Number, description: '저녁 식후' })  
  af_dinner: number

  @ApiProperty({ type: Number, description: '취침 전' })    
  bf_sleep: number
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

  @ApiProperty({ type: String, description: '메모' })
  memo: string;

  // 차트에만 필요

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  count: number;

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  dupCount: number;
}

export class dyslipidemiaDto {

  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '날짜' })
  date: Date;

  @ApiProperty({ type: Number, description: '시' })
  hour: number;

  @ApiProperty({ type: Number, description: '분' })
  minute: number;

  @ApiProperty({ type: Number, description: '총콜레스테롤' })
  cholesterol: number;

  @ApiProperty({ type: Number, description: '중성지방' })
  neutralFat: number;

  @ApiProperty({ type: Number, description: '저밀도 콜레스테롤' })
  LDL: number;

  @ApiProperty({ type: Number, description: '고밀도 콜레스테롤' })
  HDL: number;

  @ApiProperty({ type: String, description: '메모' })
  memo: string;

  // 차트에만 필요

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  count: number;

  @ApiProperty({ type: Number, description: '차트 같은 날짜 분리' })
  dupCount: number;
}