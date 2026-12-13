import { Injectable, Module } from '@nestjs/common';
import { InjectModel, MongooseModule } from '@nestjs/mongoose';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Model } from 'mongoose';
import { MailService } from './mail.service';
import { Complaint, Message, models } from './schemas';

@Injectable()
class RemindersService {
  constructor(
    @InjectModel(Complaint.name) private complaints: Model<Complaint>,
    @InjectModel(Message.name) private messages: Model<Message>,
    private mail: MailService,
  ) {}

  @Cron(CronExpression.EVERY_5_MINUTES)
  async run() {
    const old = { $lte: new Date(Date.now() - 3600000) };
    const admin = process.env.ADMIN_EMAIL!;

    for (const c of await this.complaints.find({ openedAt: null, remindedAt: null, createdAt: old })) {
      if (await this.mail.send(admin, 'Reminder: unopened complaint', `Ticket ${c.ticketId} has not been opened.`))
        await this.complaints.updateOne({ _id: c._id }, { remindedAt: new Date() });
    }

    for (const sender of ['visitor', 'admin']) {
      const filter = { sender, readAt: null, remindedAt: null };
      for (const ticketId of await this.messages.distinct('ticketId', { ...filter, createdAt: old })) {
        const complaint = await this.complaints.findOne({ ticketId });
        if (!complaint) continue;
        const to = sender === 'visitor' ? admin : complaint.email;
        const text = sender === 'visitor'
          ? `Unread message on ticket ${ticketId}.`
          : `You have an unread reply on ticket ${ticketId}. Open the private link from your first email.`;
        if (await this.mail.send(to, 'Reminder: unread message', text))
          await this.messages.updateMany({ ...filter, ticketId }, { remindedAt: new Date() });
      }
    }
  }
}

@Module({ imports: [MongooseModule.forFeature(models)], providers: [RemindersService, MailService] })
export class RemindersModule {}