import { ApiProperty } from "@nestjs/swagger";
import { CoreOutput } from "src/common/dtos/output.dto";
import { ScheduleDto } from "./schedule.dto";



export class ScheduleOutputDto extends CoreOutput {
  @ApiProperty({ type: String, description: '사용자 이메일' })
  email: string;

  @ApiProperty({ type: String, description: '복용 약' })
  drug: string;
}

export class getScheduleOutputDto extends CoreOutput {
  @ApiProperty({ type: [ScheduleDto], description: '스케쥴 리스트' })
  list: ScheduleDto[];
}

export class OCROutputDto extends CoreOutput {
  @ApiProperty({ type: [String], description: '약 리스트' })
  list: string[];
}