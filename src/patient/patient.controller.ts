import {
  Controller,
  Get,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import {
  KakaoCheckDto,
  patientChangePassDto,
  PatientDto,
  PatientFindEmailDto,
  PatientFindPassDto,
  PatientInfoDto,
  PatientInputDto,
  PatientLoginDto,
  PatientSignUpDto,
  tokenLoginDto,
  withdrawDto,
} from './dtos/patient.dto';
import { PatientService } from './patient.service';
import {
  ApiResponse,
  ApiBody,
  ApiOperation,
} from '@nestjs/swagger';
import {
  NotifyListOutputDto,
  PatientFindEmailOutputDto,
  PatientInputOutputDto,
  PatientLoginOutputDto,
  patientSignupOutputDto,
} from './dtos/patient.output.dto';
import { CoreOutput } from 'src/common/dtos/output.dto';
// import { diaryListOutputDto } from 'src/report/dtos/diaryoutput.dto';
import { OneReportOutputDto } from 'src/report/dtos/reportoutput.dto';
import {
  delMediDto,
  MediCareDto,
} from 'src/report/dtos/mediCare.dto';
import { MediCareOutputDto } from 'src/report/dtos/mediCareOutput.dto';
import { diaryListOutputDto } from 'src/report/dtos/diaryoutput.dto';

@Controller('patient')
export class PatientController {
  constructor(private readonly patientService: PatientService) { }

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
  async login(@Body() patientLoginDto: PatientLoginDto): Promise<PatientLoginOutputDto> {
    return this.patientService.login(patientLoginDto);
  }

  @Get('logout/:id')
  @ApiOperation({
    summary: '로그아웃',
    description: '로그아웃',
  })
  @ApiResponse({ status: 200, description: '로그아웃 성공' })
  logout(@Param('id') id: number): Promise<CoreOutput> {
    return this.patientService.logout(id);
  }

  @Post('tokenLogin')
  @ApiOperation({
    summary: '환자 토큰 로그인',
    description: '환자 토큰 로그인',
  })
  @ApiResponse({
    status: 201,
    description: '로그인 성공',
    type: CoreOutput,
  })
  @ApiBody({ type: tokenLoginDto })
  async tokenLogin(@Body() token: tokenLoginDto): Promise<PatientLoginOutputDto> {
    return this.patientService.tokenLogin(token);
  }

  @Post('signUp')
  @ApiOperation({
    summary: '환자 가입',
    description: '이름, 이메일, 패스워드, 전화번호로 가입',
  })
  @ApiResponse({ status: 201, description: '가입 성공', type: patientSignupOutputDto })
  @ApiBody({ type: PatientSignUpDto })
  async signUp(
    @Body() patientSignUpDto: PatientSignUpDto,
  ): Promise<patientSignupOutputDto> {
    return this.
      patientService.signUp(patientSignUpDto);
  }

  @Post('kakaoSignCheck')
  @ApiOperation({
    summary: '카카오 가입, 로그인 체크',
    description: '카카오 가입, 로그인 체크',
  })
  @ApiResponse({ status: 201, description: '체크 성공', type: patientSignupOutputDto })
  @ApiBody({ type: KakaoCheckDto })
  async kakaoSignCheck(
    @Body() signUpData: KakaoCheckDto
  ): Promise<patientSignupOutputDto> {
    console.log(signUpData)
    return this.patientService.kakaoSignCheck(signUpData);
  }

  @Post('kakaoSign')
  @ApiOperation({
    summary: '카카오 가입',
    description: '카카오 가입'
  })
  @ApiResponse({
    status: 201, description: '가입 성공', type: patientSignupOutputDto
  })
  @ApiBody({ type: KakaoCheckDto })
  async kakaoSignup(
    @Body() signUpData: KakaoCheckDto
  ): Promise<patientSignupOutputDto> {
    return this.patientService.kakaoSignup(signUpData);
  }

  @Post('input')
  @ApiOperation({
    summary: '환자 기본정보 입력',
    description: '기본 정보 입력'
  })
  @ApiResponse({ status: 201, description: '기본 정보 입력 완료', type: PatientInputOutputDto })
  async input(
    @Body() patientInputDto: PatientInputDto,
  ): Promise<PatientInputOutputDto> {
    return this.patientService.patientInput(patientInputDto);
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

  @Get('report/:email')
  @ApiOperation({
    summary: '보고 관리 불러오기',
    description: '보고 관리 불러오기',
  })
  @ApiResponse({ status: 200, description: '보고 관리 불러오기 성공' })
  reportList(@Param('email') email: string): Promise<diaryListOutputDto> {
    return this.patientService.reportList(email);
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
  @ApiOperation({ summary: '회원 탈퇴' })
  @ApiResponse({
    status: 201,
    description: '회원정보 삭제 완료',
    type: CoreOutput,
  })
  @ApiBody({ type: withdrawDto })
  async withdraw(@Body() withdraw: withdrawDto): Promise<CoreOutput> {
    return this.patientService.withdraw(withdraw);
  }

  @Post('noticheck')
  @ApiOperation({ summary: '공지 확인' })
  @ApiResponse({
    status: 201,
    description: '공지 확인',
    type: CoreOutput
  })
  async noticheck(@Body() info: PatientInfoDto): Promise<PatientLoginOutputDto> {
    return this.patientService.noticheck(info);
  }

  @Get('noticheckFalse')
  @ApiOperation({
    summary: '공지확인 false',
    description: '공지확인 false',
  })
  @ApiResponse({
    status: 201,
    description: '공지확인 false 성공',
    type: CoreOutput,
  })
  async noticheckFalse(): Promise<CoreOutput> {
    return this.patientService.noticheckFalse();
  }

  @Get('connectivity')
  @ApiOperation({
    summary: '인터넷 연결 확인',
    description: '인터넷 연결 확인'
  })
  @ApiResponse({
    status: 200,
    description: '인터넷 연결 성공',
    type: Boolean
  })
  async checkConnection(): Promise<Boolean> {
    return true;
  }

}
