import { ApiProperty } from '@nestjs/swagger';
import { CoreOutput } from 'src/common/dtos/output.dto';
import { MediCareDto } from './mediCare.dto';

export class MediCareOutputDto extends CoreOutput {
  @ApiProperty({ type: [MediCareDto], description: '복약관리 일정' })
  list: MediCareDto[];
}
