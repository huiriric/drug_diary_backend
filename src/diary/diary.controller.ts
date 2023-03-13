import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { DiaryService } from "./diary.service";
import { dyslipidemiaDto, glucoseDto, pressureDto, weightDto } from "./dtos/diary.dto";
import { DiaryOutputDto, dyslipidemiaOutputDto, glucoseOutputDto, glucoseTableOutputDto, pressureOutputDto, recentDyslipidemiaOutputDto, recentGlucoseOutputDto, recentpressureOutputDto, recentWeightOutputDto, weightOutputDto } from "./dtos/diary.output.dto";

@Controller('diary')
export class DiaryController {
  constructor(private readonly diaryService: DiaryService) { }
  @Post('postPressure')
  @ApiBody({ type: pressureDto })
  @ApiResponse({
    status: 200,
    description: '혈압 정보 입력 성공',
    type: pressureDto
  })
  async postPressure(@Body() pressure: pressureDto): Promise<DiaryOutputDto> {
    return this.diaryService.postPressure(pressure);
  }

  @Post('postGlucose')
  @ApiBody({ type: glucoseDto })
  @ApiResponse({
    status: 200,
    description: '혈당 정보 입력 성공',
    type: pressureDto
  })
  async postGlucose(@Body() glucose: glucoseDto): Promise<DiaryOutputDto> {
    return this.diaryService.postGlucose(glucose);
  }

  @Post('postWeight')
  @ApiBody({ type: weightDto })
  @ApiResponse({
    status: 200,
    description: '체중 정보 입력 성공',
    type: weightDto
  })
  async postWeight(@Body() weight: weightDto): Promise<DiaryOutputDto> {
    return this.diaryService.postWeight(weight);
  }

  @Post('postDyslipidemia')
  @ApiBody({ type: dyslipidemiaDto })
  @ApiResponse({
    status: 200,
    description: '체중 정보 입력 성공',
    type: weightDto
  })
  async postDyslipidemia(@Body() dyslipidemia: dyslipidemiaDto): Promise<DiaryOutputDto> {
    return this.diaryService.postDyslipidemia(dyslipidemia);
  }

  







  ////////////////////////////////////////////// 평균
  @Get('getPressureAver/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 혈압 평균 조회',
    description: '해당 이메일의 혈압 평균 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈압 평균 조회 성공',
    type: pressureOutputDto
  })
  getPressureAver(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<pressureOutputDto> {
    return this.diaryService.getPressureAver(email, year, month);
  }

  @Get('getGlucoseAver/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 혈당 기록 조회',
    description: '해당 이메일의 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getGlucoseAver(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getGlucoseAver(email, year, month);
  }

  @Get('getEmptyGlucoseAver/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 공복 혈당 기록 조회',
    description: '해당 이메일의 공복 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '공복 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getEmptyGlucoseAver(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getEmptyGlucoseAver(email, year, month);
  }

  @Get('getFullGlucoseAver/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 식후 혈당 기록 조회',
    description: '해당 이메일의 식후 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '식후 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getFullGlucoseAver(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getFullGlucoseAver(email, year, month);
  }

  @Get('getEtcGlucoseAver/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 Etc 혈당 기록 조회',
    description: '해당 이메일의 Etc 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: 'Etc 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getEtcGlucoseAver(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getEtcGlucoseAver(email, year, month);
  }

  @Get('getWeightAver/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 체중 평균 조회',
    description: '해당 이메일의 체중 평균 조회'
  })
  @ApiResponse({
    status: 200,
    description: '채중 평균 조회 성공',
    type: pressureOutputDto
  })
  getWeightAver(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<weightOutputDto> {
    return this.diaryService.getWeightAver(email, year, month);
  }

  @Get('getDyslipidemiaAver/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 이상지질혈증 평균 조회',
    description: '해당 이메일의 이상지질혈증 평균 조회'
  })
  @ApiResponse({
    status: 200,
    description: '이상지질혈증 평균 조회 성공',
    type: pressureOutputDto
  })
  getDyslipidemiaAver(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<dyslipidemiaOutputDto> {
    return this.diaryService.getDyslipidemiaAver(email, year, month);
  }

  





  ////////////////////////////////////////////////////// 리스트
  

  @Get('getPressureList/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 혈압 기록 조회',
    description: '해당 이메일의 혈압 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈압 기록 조회 성공',
    type: pressureOutputDto
  })
  getPressureList(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<pressureOutputDto> {
    return this.diaryService.getPressureList(email, year, month);
  }

  @Get('getGlucoseList/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 혈당 기록 조회',
    description: '해당 이메일의 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getGlucoseList(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getGlucoseList(email, year, month);
  }

  @Get('getEmptyGlucoseList/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 식전 혈당 기록 조회',
    description: '해당 이메일의 식전 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '식전 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getEmptyGlucoseList(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getEmptyGlucoseList(email, year, month);
  }

  @Get('getFullGlucoseList/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 식후 혈당 기록 조회',
    description: '해당 이메일의 식후 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '식후 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getFullGlucoseList(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getFullGlucoseList(email, year, month);
  }

  @Get('getEtcGlucoseList/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 기타 혈당 기록 조회',
    description: '해당 이메일의 기타 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '기타 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getEtcGlucoseList(
    @Param('email') email: string, @Param('year') year: number,@Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getEtcGlucoseList(email, year, month);
  }

  @Get('getWeightList/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 체중 기록 조회',
    description: '해당 이메일의 체중 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '체중 기록 조회 성공',
    type: pressureOutputDto
  })
  getWeightList(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<weightOutputDto> {
    return this.diaryService.getWeightList(email, year, month);
  }


  @Get('getDyslipidemiaList/:email/:year/:month')
  @ApiOperation({
    summary: '해당 이메일의 이상지질혈증 기록 조회',
    description: '해당 이메일의 이상지질혈증 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '이상지질혈증 기록 조회 성공',
    type: dyslipidemiaOutputDto
  })
  getDyslipidemiaList(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<dyslipidemiaOutputDto> {
    return this.diaryService.getDyslipidemiaList(email, year, month);
  }

  



  
  //////////////////////////////////////////////// 최근 값
  @Get('recentPressure/:email')
  @ApiOperation({
    summary: '최근 혈압 기록 조회',
    description: '최근 혈압 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '최근 혈압 기록 조회 성공',
    type: recentpressureOutputDto
  })
  recentPressure(
    @Param('email') email: string
  ): Promise<recentpressureOutputDto> {
    return this.diaryService.recentPressure(email);
  }
    

    
  @Get('recentFullGlucose/:email')
  @ApiOperation({
    summary: '최근 식후 혈당 기록 조회',
    description: '최근 식후 혈당 기록 조회'
  })
    @ApiResponse({
    status: 200,
    description: '최근 식후 혈당 기록 조회 성공',
    type: recentGlucoseOutputDto
    })
    recentFullGlucose(
    @Param('email') email: string
  ): Promise<recentGlucoseOutputDto> {
    return this.diaryService.recentFullGlucose(email);
  }


  @Get('recentEmptyGlucose/:email')
  @ApiOperation({
    summary: '최근 식전 혈당 기록 조회',
    description: '최근 식전 혈당 기록 조회'
  })
    @ApiResponse({
    status: 200,
    description: '최근 식전 혈당 기록 조회 성공',
    type: recentGlucoseOutputDto
    })
    recentEmptyGlucose(
    @Param('email') email: string
  ): Promise<recentGlucoseOutputDto> {
    return this.diaryService.recentEmptyGlucose(email);
  }


  @Get('recentWeight/:email')
  @ApiOperation({
    summary: '최근 몸무게 기록 조회',
    description: '최근 몸무게 기록 조회'
  })
  @ApiResponse({
  status: 200,
  description: '최근 몸무게 기록 조회 성공',
  type: recentWeightOutputDto
  })
    recentWeight(
  @Param('email') email: string
  ): Promise<recentWeightOutputDto> {
    return this.diaryService.recentWeight(email);
  }


  @Get('recentDyslipidemia/:email')
  @ApiOperation({
    summary: '최근 이상지질혈증 기록 조회',
    description: '최근 이상지질혈증 기록 조회'
  })
  @ApiResponse({
  status: 200,
  description: '최근 이상지질혈증 기록 조회 성공',
  type: recentDyslipidemiaOutputDto
  })
    recentDyslipidemia(
  @Param('email') email: string
  ): Promise<recentDyslipidemiaOutputDto> {
    return this.diaryService.recentDyslipidemia(email);
  }





  //////////////////////////////////////////////// 테이블
  @Get('getPressureTable/:email/:year/:month')
  @ApiOperation({
    summary: '혈압 테이블 조회',
    description: '혈압 테이블 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈압 테이블 조회 성공',
    type: pressureOutputDto
  })
  getPressureTable(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<pressureOutputDto> {
    return this.diaryService.getPressureTable(email, year, month);
  }

  @Get('getGlucoseTable/:email/:year/:month')
  @ApiOperation({
    summary: '혈당 테이블 조회',
    description: '혈당 테이블 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈당 테이블 조회 성공',
    type: glucoseTableOutputDto
  })
  getGlucoseTable(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<glucoseTableOutputDto> {
    return this.diaryService.getGlucoseTable(email, year, month);
  }

  @Get('getWeightTable/:email/:year/:month')
  @ApiOperation({
    summary: '체중 테이블 조회',
    description: '체중 테이블 조회'
  })
  @ApiResponse({
    status: 200,
    description: '체중 테이블 조회 성공',
    type: weightOutputDto
  })
  getWeightTable(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<weightOutputDto> {
    return this.diaryService.getWeightTable(email, year, month);
  }

  @Get('getDyslipidemiaTable/:email/:year/:month')
  @ApiOperation({
    summary: '이상지질혈증 테이블 조회',
    description: '이상지질혈증 테이블 조회'
  })
  @ApiResponse({
    status: 200,
    description: '이상지질혈증 테이블 조회 성공',
    type: dyslipidemiaOutputDto
  })
  getDyslipidemiaTable(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<dyslipidemiaOutputDto> {
    return this.diaryService.getDyslipidemiaTable(email, year, month);
  }

  




  ///////////////////////////////////////////////// 차트
  @Get('getPressureChart/:email/:year/:month')
  @ApiOperation({
    summary: '혈압 차트 조회',
    description: '혈압 차트 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈압 차트 조회 성공',
    type: pressureOutputDto
  })
  getPressureChart(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<pressureOutputDto> {
    return this.diaryService.getPressureChart(email, year, month);
  }

  @Get('getGlucoseChart/:email/:year/:month')
  @ApiOperation({
    summary: '혈당 차트 조회',
    description: '혈당 차트 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈당 차트 조회 성공',
    type: glucoseOutputDto
  })
  getGlucoseChart(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getGlucoseChart(email, year, month);
  }

  @Get('getWeightChart/:email/:year/:month')
  @ApiOperation({
    summary: '체중 차트 조회',
    description: '체중 차트 조회'
  })
  @ApiResponse({
    status: 200,
    description: '체중 차트 조회 성공',
    type: weightOutputDto
  })
  getWeightChart(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<weightOutputDto> {
    return this.diaryService.getWeightChart(email, year, month);
  }

  @Get('getDyslipidemiaChart/:email/:year/:month')
  @ApiOperation({
    summary: '이상지질혈증 차트 조회',
    description: '이상지질혈증 차트 조회'
  })
  @ApiResponse({
    status: 200,
    description: '이상지질혈증 차트 조회 성공',
    type: dyslipidemiaOutputDto
  })
  getDyslipidemiaChart(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<dyslipidemiaOutputDto> {
    return this.diaryService.getDyslipidemiaChart(email, year, month);
  }

}