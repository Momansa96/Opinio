import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as crypto from 'crypto';

@Injectable()
export class AntifraudService {
  constructor(private prisma: PrismaService) {}

  generateHash(input: string): string {
    return crypto.createHash('sha256').update(input).digest('hex');
  }

  async checkAndRecordAttempt(
    surveyId: string,
    fingerprint: string,
    ip: string,
  ): Promise<boolean> {
    const fingerprintHash = this.generateHash(fingerprint);
    const ipHash = this.generateHash(ip);

    // Vérifier si déjà voté avec ce fingerprint
    const existingResponse = await this.prisma.response.findFirst({
      where: {
        surveyId,
        fingerprintHash,
      },
    });

    if (existingResponse) {
      throw new BadRequestException('Vous avez déjà répondu à ce sondage');
    }

    // Vérifier limite IP (max 5 votes par IP par sondage - pour éviter abus)
    const ipCount = await this.prisma.antiFraudRecord.count({
      where: {
        surveyId,
        ipHash,
        attemptedAt: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000), // dernières 24h
        },
      },
    });

    if (ipCount >= 5) {
      throw new BadRequestException('Trop de tentatives depuis cette connexion');
    }

    // Enregistrer la tentative
    await this.prisma.antiFraudRecord.create({
      data: {
        surveyId,
        fingerprintHash,
        ipHash,
      },
    });

    return true;
  }
}
