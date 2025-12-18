import { ResponsesService } from './responses.service';
import { SubmitResponseDto } from './dto/submit-response.dto';
import type { Request } from 'express';
export declare class ResponsesController {
    private readonly responsesService;
    constructor(responsesService: ResponsesService);
    submit(submitResponseDto: SubmitResponseDto, req: Request): Promise<{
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
