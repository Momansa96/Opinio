import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSurveyDto } from './dto/create-survey.dto';
import { UpdateSurveyDto } from './dto/update-survey.dto';

@Injectable()
export class SurveysService {
  constructor(private prisma: PrismaService) {}

  async create(createSurveyDto: CreateSurveyDto) {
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

  async findOne(id: string) {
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
      throw new NotFoundException(`Sondage avec ID ${id} non trouvé`);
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

  async findOnePublic(id: string) {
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
      throw new NotFoundException(`Sondage non disponible`);
    }

    if (survey.expiresAt && new Date(survey.expiresAt) < new Date()) {
      throw new BadRequestException('Ce sondage a expiré');
    }

    return survey;
  }

  async update(id: string, updateSurveyDto: UpdateSurveyDto) {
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

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.survey.update({
      where: { id },
      data: { status: 'ARCHIVED' },
    });
  }

  async getResultsPublic(id: string) {
    const survey = await this.prisma.survey.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!survey) {
      throw new NotFoundException(`Sondage non trouvé`);
    }

    if (!survey.showResultsPublicly) {
      throw new BadRequestException('Les résultats de ce sondage ne sont pas publics');
    }

    return this.getResults(id);
  }

  async getResults(id: string) {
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
      const questionAnswers = responses.flatMap((r) =>
        r.answers.filter((a) => a.questionId === question.id)
      );

      const valueCounts: Record<string, number> = {};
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
}
