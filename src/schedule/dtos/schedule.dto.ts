import { forwardRef, Inject } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { CoreDto } from "src/common/dtos/core.dto";
import { Timestamp } from "typeorm";


export class ScheduleDto extends CoreDto {

  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: String, description: '약 이름' })
  drug: string;

  @ApiProperty({ type: String, description: '이미지 url' })
  drugImage: string;

  @ApiProperty({ type: String, description: '약 코드' })
  drugCode: string;

  @Inject(forwardRef(() => 'Date'))
  startday: Date;

  @Inject(forwardRef(() => 'Date'))
  day: Date;

  @ApiProperty({ type: Number, description: '복약 일 수' })
  period: number;

  @ApiProperty({ type: Number, description: '복약 횟수' })
  number: number;

  @ApiProperty({ type: String, description: '복약 간격' })
  cycle: string;

  @ApiProperty({ type: [Boolean], description: '요일' })
  week: boolean[];

  // @ApiProperty({type: [Timestamp], description: '알림 시간'})
  // time: Timestamp[];

  @ApiProperty({ type: [Number], description: '알람 시' })
  hours: number[];

  @ApiProperty({ type: [Number], description: '알람 분' })
  minutes: number[];


  @ApiProperty({ type: [Boolean], description: '알람' })
  alarm: boolean[];

  @ApiProperty({ type: [Boolean], description: '복약 체크' })
  check: boolean[];

  @ApiProperty({ type: String, description: '색상' })
  color: string;

}

export class getScheduleDto {
  @ApiProperty({ type: String, description: '이메일' })
  email: string;

  @ApiProperty({ type: Date, description: '날짜' })
  date: Date;
}

export class notificationDto {
  @ApiProperty({ type: String, description: 'Token' })
  token: string;

  @ApiProperty({ type: String, description: 'title' })
  title: string;

  @ApiProperty({ type: String, description: 'body' })
  body: string;
}

export class OCRDto {
  @ApiProperty({ type: String, description: 'prompt' })
  prompt: string;
}

export class medicineApiDto {
  @ApiProperty({ type: String, description: '약 이름' })
  name: string;

  @ApiProperty({ type: String, description: '약 이미지' })
  image: string;
}

export class getImgDto {
  @ApiProperty({ type: [String], description: '약 이름 리스트'})
  list: string[]
}