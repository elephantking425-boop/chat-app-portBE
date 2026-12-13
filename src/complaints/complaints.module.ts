import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MailService } from '../mail.service';
import { models } from '../schemas';
import { UploadsModule } from '../uploads/uploads.module';
import { ComplaintsController } from './complaints.controller';
import { ComplaintsService } from './complaints.service';

@Module({
  imports: [MongooseModule.forFeature(models), UploadsModule],
  controllers: [ComplaintsController],
  providers: [ComplaintsService, MailService],
})
export class ComplaintsModule {}