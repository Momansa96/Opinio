import { PrismaService } from '../prisma/prisma.service';
export declare class AntifraudService {
    private prisma;
    constructor(prisma: PrismaService);
    generateHash(input: string): string;
    checkAndRecordAttempt(surveyId: string, fingerprint: string, ip: string): Promise<boolean>;
}
