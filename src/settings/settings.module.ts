import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { models } from '../schemas';
import { SettingsController } from './settings.controller';
import { SettingsService } from './settings.service';

@Module({
  imports: [MongooseModule.forFeature(models)],
  controllers: [SettingsController],
  providers: [SettingsService],
})
export class SettingsModule {}