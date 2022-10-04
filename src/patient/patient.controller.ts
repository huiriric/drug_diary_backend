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
import {
  patientChangePassDto,
  PatientDto,
  PatientFindEmailDto,
  PatientFindPassDto,
  PatientLoginDto,
  PatientSignUpDto,
  withdrawDto,
} from './dtos/patient.dto';
import Patient from './entities/patient.entity';
import { PatientService } from './patient.service';
import {
  ApiResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
  ApiBody,
  ApiOperation,
  ApiCreatedResponse,
  ApiProperty,
} from '@nestjs/swagger';
import {
  NotifyListOutputDto,
  PatientAddOutputDto,
  PatientFindEmailOutputDto,
  PatientListOutputDto,
  PatientOutputDto,
} from './dtos/patient.output.dto';
import { MedicineDto } from '../report/dtos/medicine.dto';
import { SymptomDto } from 'src/report/dtos/symptom.dto';
import { CoreOutput } from 'src/common/dtos/output.dto';
import { MemoDto } from 'src/report/dtos/memo.dto';
import { diaryListOutputDto } from 'src/report/dtos/diaryoutput.dto';
import { OneReportOutputDto } from 'src/report/dtos/reportoutput.dto';
import { MemoOutputDto } from 'src/report/dtos/memo.output.dto';
import {
  delMediDto,
  getMediDto,
  MediCareDto,
} from 'src/report/dtos/mediCare.dto';
import { MediCareOutputDto } from 'src/report/dtos/mediCareOutput.dto';

@Controller('patient')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: '환자(리포터) 등록 성공, 환자 ID Return',
  })
  @ApiOperation({
    summary: '환자(리포터) 등록',
    description: '환자(리포터) 등록',
  })
  @ApiBody({ type: PatientDto })
  addPatient(@Body() patientDto: PatientDto) {
    return this.patientService.addPatient(patientDto);
  }

  // @Get('report')
  // @ApiOperation({ summary: '모든 Report 조회', description: '모든 리포트 조회 기능' })
  // @ApiCreatedResponse({ description: '전체 조회', type: PatientListOutputDto })
  // @ApiResponse({status:200, description:'All 환자 조회 성공'})
  // getAllPatients(): Promise<PatientListOutputDto>{
  //     return this.patientService.getAllPatients();
  // }

  // @Get('rId/:reportId')
  // @ApiOperation({ summary: '특정 리포트 조회', description: '환자 ID(mail로) 조회한 환자' })
  // @ApiResponse({status:200, description:'특정 회원 조회 성공'})
  // getPatientByPId(@Param('patientId') pid:string): Promise<PatientOutputDto>{
  //     return this.patientService.getPatientByPId(pid);
  // }

  @Post('login')
  @ApiOperation({
    summary: '환자 로그인',
    description: 'email, 패쓰워드로 로그인',
  })
  @ApiResponse({
    status: 201,
    description: '로그인 성공',
    type: CoreOutput,
  })
  @ApiBody({ type: PatientLoginDto })
  async login(@Body() patientLoginDto: PatientLoginDto): Promise<CoreOutput> {
    return this.patientService.login(patientLoginDto);
  }

  @Post('signUp')
  @ApiOperation({
    summary: '환자 가입',
    description: '이름, 이메일, 패스워드, 전화번호로 가입',
  })
  @ApiResponse({ status: 201, description: '가입 성공', type: CoreOutput })
  @ApiBody({ type: PatientSignUpDto })
  async signUp(
    @Body() patientSignUpDto: PatientSignUpDto,
  ): Promise<CoreOutput> {
    return this.patientService.signUp(patientSignUpDto);
  }

  @Post('findPass')
  @ApiOperation({
    summary: '비밀번호 찾기',
    description: '이메일, 핸드폰 번호로 찾기',
  })
  @ApiResponse({
    status: 201,
    description: '메일로 새로운 비밀번호 전송',
    type: CoreOutput,
  })
  @ApiBody({ type: PatientFindPassDto })
  async findPass(
    @Body() patientFindPassDto: PatientFindPassDto,
  ): Promise<CoreOutput> {
    return this.patientService.findPass(patientFindPassDto);
  }

  @Post('changePass')
  @ApiOperation({ summary: '비밀번호 수정', description: '비밀번호 수정' })
  @ApiResponse({ status: 201, description: '비밀번호 수정 성공' })
  @ApiBody({ type: patientChangePassDto })
  async changePass(
    @Body() patientChangePassDto: patientChangePassDto,
  ): Promise<CoreOutput> {
    return this.patientService.changePass(patientChangePassDto);
  }

  @Post('findEmail')
  @ApiOperation({
    summary: '이메일 찾기',
    description: '이름, 핸드폰 번호로 찾기',
  })
  @ApiResponse({
    status: 201,
    description: '이메일 일부 출력',
    type: CoreOutput,
  })
  @ApiBody({ type: PatientFindEmailDto })
  async findEmail(
    @Body() patientFindEmailDto: PatientFindEmailDto,
  ): Promise<PatientFindEmailOutputDto> {
    return this.patientService.findEmail(patientFindEmailDto);
  }

  @Post('record')
  @ApiOperation({
    summary: '기록 관리',
    description: '기록 관리',
  })
  @ApiResponse({
    status: 201,
    description: '기록 저장',
    type: CoreOutput,
  })
  @ApiBody({ type: MemoDto })
  async saveMemo(@Body() memoDto: MemoDto): Promise<CoreOutput> {
    return this.patientService.saveMemo(memoDto);
  }

  @Get('record/:email')
  @ApiOperation({
    summary: '기록 관리 불러오기',
    description: '기록 관리 불러오기',
  })
  @ApiResponse({ status: 200, description: '기록 관리 불러오기 성공' })
  recordList(@Param('email') email: string): Promise<diaryListOutputDto> {
    return this.patientService.recordList(email);
  }

  @Get('report/:email')
  @ApiOperation({
    summary: '보고 관리 불러오기',
    description: '보고 관리 불러오기',
  })
  @ApiResponse({ status: 200, description: '보고 관리 불러오기 성공' })
  reportList(@Param('email') email: string): Promise<diaryListOutputDto> {
    return this.patientService.reportList(email);
  }

  @Get('allDiary/:email')
  @ApiOperation({
    summary: 'diary 전체 불러오기',
    description: 'diary 전체 불러오기',
  })
  @ApiResponse({ status: 200, description: 'diary 전체 불러오기 성공' })
  diaryList(@Param('email') email: string): Promise<diaryListOutputDto> {
    return this.patientService.diaryList(email);
  }

  @Get('getOneReport/:id')
  @ApiOperation({
    summary: '특정 리포트 정보 불러오기',
    description: '특정 리포트 정보 불러오기',
  })
  @ApiResponse({ status: 200, description: '특정 리포트 정보 불러오기 성공' })
  getOneReport(@Param('id') id: number): Promise<OneReportOutputDto> {
    return this.patientService.getOneReport(id);
  }

  @Get('getOneMemo/:id')
  @ApiOperation({
    summary: '특정 리포트 정보 불러오기',
    description: '특정 리포트 정보 불러오기',
  })
  @ApiResponse({ status: 200, description: '특정 리포트 정보 불러오기 성공' })
  getOneMemo(@Param('id') id: number): Promise<MemoOutputDto> {
    return this.patientService.getOneMemo(id);
  }

  @Get('notify')
  @ApiOperation({
    summary: '공지사항 불러오기',
    description: '공지사항 불러오기',
  })
  @ApiResponse({ status: 200, description: '공지사항 불러오기 성공' })
  getNotify(): Promise<NotifyListOutputDto> {
    return this.patientService.getNotify();
  }

  @Post('saveMediCare')
  @ApiOperation({
    summary: '복약관리 저장하기',
    description: '복약관리 저장하기',
  })
  @ApiResponse({
    status: 201,
    description: '복약관리 저장',
    type: CoreOutput,
  })
  @ApiBody({ type: MediCareDto })
  async saveMediCare(@Body() mediCareDto: MediCareDto): Promise<CoreOutput> {
    return this.patientService.saveMediCare(mediCareDto);
  }

  @Get('getMediCare/:email')
  @ApiOperation({
    summary: '복약관리 불러오기',
    description: '복약관리 불러오기',
  })
  @ApiResponse({
    status: 201,
    description: '복약관리 불러오기 성공',
    type: CoreOutput,
  })
  async getMediCare(@Param('email') email: string): Promise<MediCareOutputDto> {
    return this.patientService.getMediCare(email);
  }

  @Post('deleteMediCare')
  @ApiOperation({ summary: '복약관리 삭제', description: '복약관리 삭제' })
  @ApiResponse({
    status: 201,
    description: '복약관리 삭제 성공',
    type: CoreOutput,
  })
  @ApiBody({ type: delMediDto })
  async deleteMediCare(@Body() delMediDto: delMediDto): Promise<CoreOutput> {
    return this.patientService.deleteMediCare(delMediDto);
  }

  @Post('withdraw')
  @ApiOperation({ summary: '회원 탈퇴'})
  @ApiResponse({
    status:201,
    description: '회원정보 삭제 완료',
    type: CoreOutput,
  })
  @ApiBody({ type: withdrawDto})
  async withdraw(@Body() withdraw: withdrawDto): Promise<CoreOutput> {
    return this.patientService.withdraw(withdraw);
  }
}
