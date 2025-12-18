import { Controller, Post, Body, Req } from '@nestjs/common';
import { ResponsesService } from './responses.service';
import { SubmitResponseDto } from './dto/submit-response.dto';
import type { Request } from 'express';

@Controller('responses')
export class ResponsesController {
  constructor(private readonly responsesService: ResponsesService) {}

  @Post()
  async submit(@Body() submitResponseDto: SubmitResponseDto, @Req() req: Request) {
    const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
    return this.responsesService.submitResponse(submitResponseDto, ip);
  }
}
