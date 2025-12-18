import { IsEnum, IsOptional } from 'class-validator';

export enum SurveyStatus {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  ARCHIVED = 'ARCHIVED',
}

export class UpdateSurveyDto {
  @IsEnum(SurveyStatus)
  @IsOptional()
  status?: SurveyStatus;
}
