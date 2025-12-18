export declare enum QuestionType {
    YES_NO = "YES_NO",
    SINGLE_CHOICE = "SINGLE_CHOICE",
    MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
    SCALE_1_5 = "SCALE_1_5"
}
export declare class CreateQuestionDto {
    text: string;
    type: QuestionType;
    options?: string[];
    order: number;
}
export declare class CreateSurveyDto {
    title: string;
    description?: string;
    category?: string;
    showResultsPublicly?: boolean;
    expiresAt?: Date;
    questions: CreateQuestionDto[];
}
