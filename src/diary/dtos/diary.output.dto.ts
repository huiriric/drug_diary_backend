import { ApiProperty } from "@nestjs/swagger";
import { CoreOutput } from "src/common/dtos/output.dto";
import { dyslipidemiaDto, glucoseDto, glucoseTableDto, pressureDto, weightDto } from "./diary.dto";


export class DiaryOutputDto extends CoreOutput {

  @ApiProperty({ type: Number, description: 'post된 데이터' })
  data: number;

}

export class pressureOutputDto extends CoreOutput {
  @ApiProperty({ type: [pressureDto], description: '혈압 기록' })
  data: pressureDto[];
}

export class glucoseOutputDto extends CoreOutput {
  @ApiProperty({ type: [glucoseDto], description: '혈당 기록' })
  data: glucoseDto[];
}

export class glucoseTableOutputDto extends CoreOutput {
  @ApiProperty({ type: [glucoseTableDto], description: '혈당 기록 테이블' })
  data: glucoseTableDto[];
}

export class weightOutputDto extends CoreOutput {
  @ApiProperty({ type: [weightDto], description: '체중 기록' })
  data: weightDto[];
}

export class dyslipidemiaOutputDto extends CoreOutput {
  @ApiProperty({ type: [dyslipidemiaDto], description: '이상지질혈증 기록' })
  data: dyslipidemiaDto[];
}

export class recentpressureOutputDto extends CoreOutput {
  @ApiProperty({ type: pressureDto, description: '최근 혈압 기록' })
  data: pressureDto
  // result: Promise<any>;
}

export class recentGlucoseOutputDto extends CoreOutput {
  @ApiProperty({ type: glucoseDto, description: '최근 혈당 기록' })
  data: glucoseDto
}

export class recentWeightOutputDto extends CoreOutput {
  @ApiProperty({ type: weightDto, description: '최근 체중 기록' })
  data: weightDto
}

export class recentDyslipidemiaOutputDto extends CoreOutput {
  @ApiProperty({ type: dyslipidemiaDto, description: '최근 이상지질혈증 기록' })
  data: dyslipidemiaDto
}