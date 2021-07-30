import { ApiProperty } from '@nestjs/swagger';
import { CoreOutput } from 'src/common/dtos/output.dto';
// import { Exclude } from 'class-transformer';

export class PatientDto {
    @ApiProperty({ type: Number, description: '환자 ID(Primary Key, AutoIncremental' })
    id:number;

    @ApiProperty({ type: String, description: '환자 개인 아이디, 카카오 계정 mail' })
    userId?:string;
    
    @ApiProperty({ type: String, description: '환자 패쓰워드' })
    pass?:string;

    @ApiProperty({ type: String, description: '환자 이름' })
    name?:string;

    @ApiProperty({ type: String, description: '환자 핸드폰 번호' })
    mobileNum:string;

    @ApiProperty({ type: Date, description: '생년- 4자리숫자 ex)1985' })
    birth:Date;

    @ApiProperty({ type: String, description: '성별 남:M, 여:F' })
    gender:string;
    
    // @ApiProperty({ type: Number, description: '문진 아이디(Foreign Key)'})
    // munjinId:number;
}
