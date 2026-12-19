import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module';
import { UploadsModule } from './uploads/uploads.module';
import { SettingsModule } from './settings/settings.module';
import { ExperienceModule } from './experience/experience.module';
import { CasesModule } from './cases/cases.module';
import { ReviewsModule } from './reviews/reviews.module';
import { ComplaintsModule } from './complaints/complaints.module';
import { ChatModule } from './chat/chat.module';
import { ScheduleModule } from '@nestjs/schedule';
import { RemindersModule } from './reminders.module';
import { CertificationsModule } from './certifications/certifications.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    JwtModule.register({ global: true }),
    ScheduleModule.forRoot(),
    RemindersModule,
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
    AuthModule,
    UploadsModule,
    SettingsModule,
    ExperienceModule,
    CasesModule,
    ReviewsModule,
    ComplaintsModule,
    ChatModule,
    CertificationsModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}    