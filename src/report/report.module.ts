import { Module } from '@nestjs/common';
import { TypeOrmModule } from "@nestjs/typeorm";
import Report from './entities/report.entity';
import Medicine from './entities/medicine.entity';
import Symptom from './entities/symptom.entity';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';

@Module({
    imports: [TypeOrmModule.forFeature([Report, Medicine, Symptom])],
    controllers: [ReportController],
    providers: [ReportService],
})

export class ReportModule {} 