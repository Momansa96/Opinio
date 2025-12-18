import { PrismaService } from '../prisma/prisma.service';
import { AntifraudService } from '../antifraud/antifraud.service';
import { SubmitResponseDto } from './dto/submit-response.dto';
export declare class ResponsesService {
    private prisma;
    private antifraudService;
    constructor(prisma: PrismaService, antifraudService: AntifraudService);
    submitResponse(submitResponseDto: SubmitResponseDto, ip: string): Promise<{
        answers: {
            id: string;
            createdAt: Date;
            responseId: string;
            questionId: string;
            value: string[];
        }[];
    } & {
        id: string;
        surveyId: string;
        fingerprintHash: string;
        submittedAt: Date;
    }>;
}
