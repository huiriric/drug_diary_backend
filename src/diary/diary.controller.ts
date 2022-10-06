import { Body, Controller, Post } from "@nestjs/common";
import { ApiBody, ApiResponse } from "@nestjs/swagger";
import { DiaryService } from "./diary.service";
import { glucoseDto, pressureDto, weightDto } from "./dtos/diary.dto";
import { DiaryOutputDto } from "./dtos/diary.output.dto";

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


}