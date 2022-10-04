import { ApiProperty } from "@nestjs/swagger";
import { CoreOutput } from "src/common/dtos/output.dto";



export class ScheduleOutputDto extends CoreOutput {
  @ApiProperty({ type: String, description: '사용자 이메일'})
  email: string;

  @ApiProperty({ type: String, description: '복용 약'})
  drug: string;
}