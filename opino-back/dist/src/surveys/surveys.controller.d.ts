import { SurveysService } from './surveys.service';
import { CreateSurveyDto } from './dto/create-survey.dto';
import { UpdateSurveyDto } from './dto/update-survey.dto';
export declare class SurveysController {
    private readonly surveysService;
    constructor(surveysService: SurveysService);
    create(createSurveyDto: CreateSurveyDto): Promise<{
        questions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            text: string;
            type: import(".prisma/client").$Enums.QuestionType;
            options: string[];
            order: number;
            surveyId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        category: string | null;
        showResultsPublicly: boolean;
        expiresAt: Date | null;
        status: import(".prisma/client").$Enums.SurveyStatus;
    }>;
    findAll(): Promise<({
        questions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            text: string;
            type: import(".prisma/client").$Enums.QuestionType;
            options: string[];
            order: number;
            surveyId: string;
        }[];
        _count: {
            responses: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        category: string | null;
        showResultsPublicly: boolean;
        expiresAt: Date | null;
        status: import(".prisma/client").$Enums.SurveyStatus;
    })[]>;
    findOne(id: string): Promise<{
        questions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            text: string;
            type: import(".prisma/client").$Enums.QuestionType;
            options: string[];
            order: number;
            surveyId: string;
        }[];
        _count: {
            responses: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        category: string | null;
        showResultsPublicly: boolean;
        expiresAt: Date | null;
        status: import(".prisma/client").$Enums.SurveyStatus;
    }>;
    findAllPublic(): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string | null;
        category: string | null;
        _count: {
            responses: number;
        };
    }[]>;
    findOnePublic(id: string): Promise<{
        questions: {
            id: string;
            text: string;
            type: import(".prisma/client").$Enums.QuestionType;
            options: string[];
            order: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        category: string | null;
        showResultsPublicly: boolean;
        expiresAt: Date | null;
        status: import(".prisma/client").$Enums.SurveyStatus;
    }>;
    getResults(id: string): Promise<{
        survey: {
            id: string;
            title: string;
            description: string | null;
        };
        totalResponses: number;
        results: {
            questionId: string;
            questionText: string;
            questionType: import(".prisma/client").$Enums.QuestionType;
            totalResponses: number;
            results: Record<string, number>;
        }[];
    }>;
    update(id: string, updateSurveyDto: UpdateSurveyDto): Promise<{
        questions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            text: string;
            type: import(".prisma/client").$Enums.QuestionType;
            options: string[];
            order: number;
            surveyId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        category: string | null;
        showResultsPublicly: boolean;
        expiresAt: Date | null;
        status: import(".prisma/client").$Enums.SurveyStatus;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        category: string | null;
        showResultsPublicly: boolean;
        expiresAt: Date | null;
        status: import(".prisma/client").$Enums.SurveyStatus;
    }>;
}
