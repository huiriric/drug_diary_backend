import { ApiProperty } from "@nestjs/swagger";
import { CoreOutput } from "src/common/dtos/output.dto";

export class medraDto {
  @ApiProperty({ type: Number, description: '코드' })
  m_code: number;

  @ApiProperty({ type: String, description: '증상' })
  k_llt: string;
}

export class medraListDto extends CoreOutput {
  @ApiProperty({ type: [medraDto], description: '검색 결과 리스트' })
  list: medraDto[]
}