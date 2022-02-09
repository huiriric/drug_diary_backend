import { ApiProperty } from '@nestjs/swagger';
import { CoreDto } from 'src/common/dtos/core.dto';
import { CoreOutput } from 'src/common/dtos/output.dto';
import { MemoDto } from './memo.dto';

export class MemoOutputDto extends CoreOutput {
  @ApiProperty({
    type: MemoDto,
    description: '전체 메모 내용',
  })
  memo: MemoDto;
}
