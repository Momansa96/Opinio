import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { SurveysModule } from './surveys/surveys.module';
import { ResponsesModule } from './responses/responses.module';
import { AntifraudModule } from './antifraud/antifraud.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    SurveysModule,
    ResponsesModule,
    AntifraudModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
