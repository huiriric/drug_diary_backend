import { ApiProperty } from '@nestjs/swagger';
import { CoreDto } from 'src/common/dtos/core.dto';
import { CoreOutput } from 'src/common/dtos/output.dto';
import Report from '../entities/report.entity';
// import { Exclude } from 'class-transformer';

export class MedicineDto{

    @ApiProperty({ type: String, description: '복용약 이름' })
    name:string;

    @ApiProperty({ type: String, description: '복욕양 코드' })
    code:string;

    @ApiProperty({ type: String, description: '복용 주기 ex) 6h(6시간), 2d(2일), 1w(1주)' })
    takingTerm:string;

    @ApiProperty({ type: String, description: '1회 복용 량 ex) 3ml(3밀리리터) ' })
    dose:string;

    @ApiProperty({ type: Date, description: '복용 시작일' })
    takingStartDay:Date;

    @ApiProperty({ type: Date, description: '복용 종료일' })
    takingEndDay:Date;
    
    @ApiProperty({ type: Number, description: '리포트 아이디(Foreign Key)'})
    report:Report;

}
