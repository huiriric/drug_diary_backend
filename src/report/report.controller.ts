import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  Put,
  Delete,
  Param,
} from '@nestjs/common';
import { ReportService } from './report.service';
import {
  ApiResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
  ApiBody,
  ApiOperation,
  ApiCreatedResponse,
} from '@nestjs/swagger';
import { MedicineDto } from './dtos/medicine.dto';
import { SymptomDto } from 'src/report/dtos/symptom.dto';
import {
  MedicineListOutputDto,
  SymptomListOutputDto,
} from './dtos/reportoutput.dto';
import { ReportDto } from './dtos/report.dto';

@Controller('report')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Post('medicine')
  @ApiCreatedResponse({
    status: 201,
    description: '투약(Medicine) 등록 성공, 투약 ID(medicineId) Return',
  })
  @ApiOperation({
    summary: '투약 정보 등록',
    description: '투약(Medicine) 등록',
  })
  @ApiBody({ type: MedicineDto })
  addMedicine(@Body() medicineDto: MedicineDto) {
    return this.reportService.addMedicine(medicineDto);
  }

  @Post('symptom')
  @ApiCreatedResponse({
    status: 201,
    description: '증상(Symptom) 등록 성공, 증상 ID(symptomId) Return',
  })
  @ApiOperation({ summary: '증상 등록', description: '증상(Symptom) 등록' })
  @ApiBody({ type: SymptomDto })
  addSymptom(@Body() symptomDto: SymptomDto) {
    return this.reportService.addSymptom(symptomDto);
  }

  @Post()
  @ApiCreatedResponse({ status: 201, description: 'Report 등록 성공' })
  @ApiOperation({ summary: '리포트 등록', description: '리포트 등록' })
  @ApiBody({ type: ReportDto })
  addReport(@Body() reportDto: ReportDto) {
    return this.reportService.addReport(reportDto);
  }

  @Get('medicine')
  @ApiOperation({
    summary: '모든 투약(medicine) 정보 조회',
    description: '모든 투약(medicine) 조회',
  })
  @ApiResponse({
    status: 200,
    description: 'All 투약 정보(medicine) 조회 성공',
    type: MedicineListOutputDto,
  })
  getAllPatients(): Promise<MedicineListOutputDto> {
    return this.reportService.getAllMedicines();
  }

  @Get('medicine/:reportId')
  @ApiOperation({
    summary: '특정 리포트의 투약(medicine) 정보 조회',
    description: '특정 리포트의 투약(medicine) 조회',
  })
  @ApiResponse({
    status: 200,
    description: '투약 정보 조회 성공',
    type: MedicineListOutputDto,
  })
  getMedicinesByReport(
    @Param('reportId') reportId: number,
  ): Promise<MedicineListOutputDto> {
    return this.reportService.getMedicinesByReportId(reportId);
  }

  @Get('symptom/:reportId')
  @ApiOperation({
    summary: '특정 리포트의 증상(symptom) 정보 조회',
    description: '특정 리포트의 증상(symptom) 조회',
  })
  @ApiResponse({
    status: 200,
    description: '증상 조회 성공',
    type: SymptomListOutputDto,
  })
  getSymptomsByReport(
    @Param('reportId') reportId: number,
  ): Promise<SymptomListOutputDto> {
    return this.reportService.getSymptomsByReportId(reportId);
  }

  @Get('searchMedra/:search')
  @ApiResponse({
    status: 200,
    description: '증상 검색 성공',
  })
  @ApiOperation({ summary: '증상 검색', description: '증상 검색' })
  searchSymptom(@Param('search') search: string) {
    return this.reportService.searchSymptom(search);
  }

  

  // @Get('rId/:reportId')
  // @ApiOperation({ summary: '특정 리포트 조회', description: '환자 ID(mail로) 조회한 환자' })
  // @ApiResponse({status:200, description:'특정 회원 조회 성공'})
  // getPatientByPId(@Param('patientId') pid:string): Promise<PatientOutputDto>{
  //     return this.patientService.getPatientByPId(pid);
  // }

  // @Post('login')
  // @ApiOperation({ summary: '환자 로그인', description: 'mail, 패쓰워드로 로그인' })
  // @ApiResponse({status:201, description:'로그인 성공', type:PatientLoginOutputDto})
  // @ApiBody({type:PatientLoginDto})
  // async login(@Body() patientLoginDto: PatientLoginDto): Promise<PatientLoginOutputDto> {
  //     return this.patientService.login(patientLoginDto);
  // }
}
