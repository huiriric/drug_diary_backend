import { ApiProperty } from "@nestjs/swagger";
import { CoreOutput } from "src/common/dtos/output.dto";


export class DiaryOutputDto extends CoreOutput {

  @ApiProperty({ type: Number, description: 'post된 데이터' })
  data: number;

}