import { ApiProperty } from '@nestjs/swagger';
import { CoreOutput } from 'src/common/dtos/output.dto';

// export class diaryOutputDto {
//   @ApiProperty({ type: String, description: '타이틀' })
//   title: Date;

//   @ApiProperty({ type: String, description: '내용' })
//   content: string;

//   @ApiProperty({ type: Number, description: 'ID' })
//   id: number;

//   @ApiProperty({ type: Boolean, description: '메모인지 아닌지' })
//   ismemo: boolean;
// }

// export class diaryListOutputDto extends CoreOutput {
//   @ApiProperty({ type: [diaryOutputDto], description: '관리 리스트' })
//   list: diaryOutputDto[];
// }
