import { ApiProperty } from "@nestjs/swagger";
import { CoreOutput } from "src/common/dtos/output.dto";
import { medicineApi } from "../entities/schedule.entity";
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

export class mediImg {
  @ApiProperty({ type: String })
  name: string;

  @ApiProperty({ type: String })
  image: string;
}

export class mediImgOutputDto extends CoreOutput {
  @ApiProperty({ type: [mediImg] })
  list: (string | string[])[]
}
