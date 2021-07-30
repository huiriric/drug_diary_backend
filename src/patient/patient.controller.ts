import { Controller, Get, Post, Body, Req, Put, Delete, Param } from '@nestjs/common';
import { PatientDto } from './dtos/patient.dto';
import Patient from './entities/patient.entity';
import { PatientService } from './patient.service';
import {
    ApiResponse,
    ApiOkResponse,
    ApiUnauthorizedResponse,
    ApiBody,
    ApiOperation,
    ApiCreatedResponse,
} from '@nestjs/swagger';
import { PatientListOutputDto,  PatientOutputDto } from './dtos/patient.output.dto';
import { ReportDto } from './dtos/report.dto';

@Controller('patient')
export class PatientController{
    constructor(private readonly patientService: PatientService){}
    
    @Post()
    @ApiResponse({status:201, description:' 환자(유저) 등록 성공'})
    @ApiOperation({ summary: '환자(유저) 등록', description: '환자(유저) 등록' })
    @ApiBody({type:PatientDto})
    addPatient(@Body() patientDto: PatientDto){
        return this.patientService.addPatient(patientDto);
    }

    @Post('report')
    @ApiResponse({status:201, description:'부작용 리포트 등록 성공'})
    @ApiOperation({ summary: '부작용 리포트 등록', description: '부작용 리포트 등록' })
    @ApiBody({type:ReportDto})
    addMunjin(@Body() munjinDto: ReportDto){
        return this.patientService.addMunjin(munjinDto);
    }

    @Get('report')
    @ApiOperation({ summary: '모든 Report 조회', description: '모든 리포트 조회 기능' })
    @ApiCreatedResponse({ description: '전체 조회', type: PatientListOutputDto })
    @ApiResponse({status:200, description:'All 환자 조회 성공'})
    getAllPatients(): Promise<PatientListOutputDto>{
        return this.patientService.getAllPatients();
    }

    @Get('rId/:reportId')
    @ApiOperation({ summary: '특정 리포트 조회', description: '환자 ID(mail로) 조회한 환자' })
    @ApiResponse({status:200, description:'특정 회원 조회 성공'})
    getPatientByPId(@Param('patientId') pid:string): Promise<PatientOutputDto>{
        return this.patientService.getPatientByPId(pid);
    }

    // @Post('login')
    // @ApiOperation({ summary: '환자 로그인', description: 'mail, 패쓰워드로 로그인' })
    // @ApiResponse({status:201, description:'로그인 성공', type:PatientLoginOutputDto})
    // @ApiBody({type:PatientLoginDto})
    // async login(@Body() patientLoginDto: PatientLoginDto): Promise<PatientLoginOutputDto> {
    //     return this.patientService.login(patientLoginDto);
    // }

}