export declare class AnswerDto {
    questionId: string;
    value: string[];
}
export declare class SubmitResponseDto {
    surveyId: string;
    fingerprint: string;
    answers: AnswerDto[];
}
