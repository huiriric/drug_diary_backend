import { ApiProperty } from '@nestjs/swagger';
export class CoreDto {
  @ApiProperty({
    type: Number,
    description: 'Auto increasingly created number',
  })
  id: number;

  @ApiProperty({ type: Date, description: '생성 시각' })
  createdAt: Date;

  @ApiProperty({ type: Date, description: '업데이트 시각' })
  updatedAt: Date;
}
