import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AntifraudService } from '../antifraud/antifraud.service';
import { SubmitResponseDto } from './dto/submit-response.dto';

@Injectable()
export class ResponsesService {
  constructor(
    private prisma: PrismaService,
    private antifraudService: AntifraudService,
  ) {}

  async submitResponse(submitResponseDto: SubmitResponseDto, ip: string) {
    const { surveyId, fingerprint, answers } = submitResponseDto;

    // Vérifier anti-fraude
    await this.antifraudService.checkAndRecordAttempt(surveyId, fingerprint, ip);

    const fingerprintHash = this.antifraudService.generateHash(fingerprint);

    // Créer la réponse avec les answers
    return this.prisma.response.create({
      data: {
        surveyId,
        fingerprintHash,
        answers: {
          create: answers.map((answer) => ({
            questionId: answer.questionId,
            value: answer.value,
          })),
        },
      },
      include: {
        answers: true,
      },
    });
  }
}
