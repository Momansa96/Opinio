import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { SurveysService } from './surveys.service';
import { CreateSurveyDto } from './dto/create-survey.dto';
import { UpdateSurveyDto } from './dto/update-survey.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('surveys')
export class SurveysController {
  constructor(private readonly surveysService: SurveysService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createSurveyDto: CreateSurveyDto) {
    return this.surveysService.create(createSurveyDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.surveysService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.surveysService.findOne(id);
  }

  @Get('public/all')
  findAllPublic() {
    return this.surveysService.findAllPublic();
  }

  @Get(':id/public')
  findOnePublic(@Param('id') id: string) {
    return this.surveysService.findOnePublic(id);
  }

  @Get(':id/results/public')
  getResultsPublic(@Param('id') id: string) {
    return this.surveysService.getResultsPublic(id);
  }

  @Get(':id/results')
  @UseGuards(JwtAuthGuard)
  getResults(@Param('id') id: string) {
    return this.surveysService.getResults(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() updateSurveyDto: UpdateSurveyDto) {
    return this.surveysService.update(id, updateSurveyDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.surveysService.remove(id);
  }
}
