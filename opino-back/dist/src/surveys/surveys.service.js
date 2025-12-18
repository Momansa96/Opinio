"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SurveysService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SurveysService = class SurveysService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createSurveyDto) {
        const { questions, ...surveyData } = createSurveyDto;
        return this.prisma.survey.create({
            data: {
                ...surveyData,
                questions: {
                    create: questions,
                },
            },
            include: {
                questions: {
                    orderBy: { order: 'asc' },
                },
            },
        });
    }
    async findAll() {
        return this.prisma.survey.findMany({
            include: {
                questions: {
                    orderBy: { order: 'asc' },
                },
                _count: {
                    select: { responses: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const survey = await this.prisma.survey.findUnique({
            where: { id },
            include: {
                questions: {
                    orderBy: { order: 'asc' },
                },
                _count: {
                    select: { responses: true },
                },
            },
        });
        if (!survey) {
            throw new common_1.NotFoundException(`Sondage avec ID ${id} non trouvé`);
        }
        return survey;
    }
    async findAllPublic() {
        return this.prisma.survey.findMany({
            where: {
                status: 'ACTIVE',
                OR: [
                    { expiresAt: null },
                    { expiresAt: { gte: new Date() } }
                ]
            },
            select: {
                id: true,
                title: true,
                description: true,
                category: true,
                createdAt: true,
                _count: {
                    select: { responses: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOnePublic(id) {
        const survey = await this.prisma.survey.findUnique({
            where: { id, status: 'ACTIVE' },
            include: {
                questions: {
                    orderBy: { order: 'asc' },
                    select: {
                        id: true,
                        text: true,
                        type: true,
                        options: true,
                        order: true,
                    },
                },
            },
        });
        if (!survey) {
            throw new common_1.NotFoundException(`Sondage non disponible`);
        }
        if (survey.expiresAt && new Date(survey.expiresAt) < new Date()) {
            throw new common_1.BadRequestException('Ce sondage a expiré');
        }
        return survey;
    }
    async update(id, updateSurveyDto) {
        await this.findOne(id);
        return this.prisma.survey.update({
            where: { id },
            data: updateSurveyDto,
            include: {
                questions: {
                    orderBy: { order: 'asc' },
                },
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.survey.update({
            where: { id },
            data: { status: 'ARCHIVED' },
        });
    }
    async getResults(id) {
        const survey = await this.findOne(id);
        const responses = await this.prisma.response.findMany({
            where: { surveyId: id },
            include: {
                answers: {
                    include: {
                        question: true,
                    },
                },
            },
        });
        const results = survey.questions.map((question) => {
            const questionAnswers = responses.flatMap((r) => r.answers.filter((a) => a.questionId === question.id));
            const valueCounts = {};
            questionAnswers.forEach((answer) => {
                answer.value.forEach((v) => {
                    valueCounts[v] = (valueCounts[v] || 0) + 1;
                });
            });
            return {
                questionId: question.id,
                questionText: question.text,
                questionType: question.type,
                totalResponses: questionAnswers.length,
                results: valueCounts,
            };
        });
        return {
            survey: {
                id: survey.id,
                title: survey.title,
                description: survey.description,
            },
            totalResponses: responses.length,
            results,
        };
    }
};
exports.SurveysService = SurveysService;
exports.SurveysService = SurveysService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SurveysService);
//# sourceMappingURL=surveys.service.js.map