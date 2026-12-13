import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { models } from '../schemas';
import { ExperienceController } from './experience.controller';
import { ExperienceService } from './experience.service';

@Module({
  imports: [MongooseModule.forFeature(models)],
  controllers: [ExperienceController],
  providers: [ExperienceService],
})
export class ExperienceModule {}