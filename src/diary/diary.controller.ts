import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { DiaryService } from "./diary.service";
import { glucoseDto, pressureDto, weightDto } from "./dtos/diary.dto";
import { DiaryOutputDto, glucoseOutputDto, glucoseTableOutputDto, pressureOutputDto, weightOutputDto } from "./dtos/diary.output.dto";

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

  @Get('getPressure/:email')
  @ApiOperation({
    summary: '해당 이메일의 혈압 기록 조회',
    description: '해당 이메일의 혈압 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈압 기록 조회 성공',
    type: pressureOutputDto
  })
  getPressure(
    @Param('email') email: string,
  ): Promise<pressureOutputDto> {
    return this.diaryService.getPressure(email);
  }

  @Get('getGlucose/:email')
  @ApiOperation({
    summary: '해당 이메일의 혈당 기록 조회',
    description: '해당 이메일의 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getGlucose(
    @Param('email') email: string,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getGlucose(email);
  }

  @Get('getEmptyGlucose/:email')
  @ApiOperation({
    summary: '해당 이메일의 공복 혈당 기록 조회',
    description: '해당 이메일의 공복 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '공복 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getEmptyGlucose(
    @Param('email') email: string,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getEmptyGlucose(email);
  }

  @Get('getFullGlucose/:email')
  @ApiOperation({
    summary: '해당 이메일의 식후 혈당 기록 조회',
    description: '해당 이메일의 식후 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '식후 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getFullGlucose(
    @Param('email') email: string,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getFullGlucose(email);
  }

  @Get('getEtcGlucose/:email')
  @ApiOperation({
    summary: '해당 이메일의 Etc 혈당 기록 조회',
    description: '해당 이메일의 Etc 혈당 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: 'Etc 혈당 기록 조회 성공',
    type: glucoseOutputDto
  })
  getEtcGlucose(
    @Param('email') email: string,
  ): Promise<glucoseOutputDto> {
    return this.diaryService.getEtcGlucose(email);
  }

  @Get('getWeight/:email')
  @ApiOperation({
    summary: '해당 이메일의 체중 기록 조회',
    description: '해당 이메일의 체중 기록 조회'
  })
  @ApiResponse({
    status: 200,
    description: '채중 기록 조회 성공',
    type: pressureOutputDto
  })
  getWeight(
    @Param('email') email: string,
  ): Promise<weightOutputDto> {
    return this.diaryService.getWeight(email);
  }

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
    type: glucoseTableOutputDto
  })
  getWeightTable(
    @Param('email') email: string, @Param('year') year: number, @Param('month') month: number,
  ): Promise<weightOutputDto> {
    return this.diaryService.getWeightTable(email, year, month);
  }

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

}