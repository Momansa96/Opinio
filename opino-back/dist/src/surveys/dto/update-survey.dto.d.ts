export declare enum SurveyStatus {
    ACTIVE = "ACTIVE",
    CLOSED = "CLOSED",
    ARCHIVED = "ARCHIVED"
}
export declare class UpdateSurveyDto {
    status?: SurveyStatus;
}
