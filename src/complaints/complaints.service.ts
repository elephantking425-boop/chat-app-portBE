import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { createHash, randomBytes } from 'crypto';
import { Model } from 'mongoose';
import { MailService } from '../mail.service';
import { Complaint, Message } from '../schemas';
import { UploadsService } from '../uploads/uploads.service';

export const hashKey = (key: string) => createHash('sha256').update(key).digest('hex');

@Injectable()
export class ComplaintsService {
  constructor(
    @InjectModel(Complaint.name) private complaints: Model<Complaint>,
    @InjectModel(Message.name) private messages: Model<Message>,
    private uploads: UploadsService,
    private mail: MailService,
  ) {}

  async create(data: { email: string; subject: string; details: string }, file?: Express.Multer.File) {
    const ticketId = 'TKT-' + randomBytes(5).toString('hex').toUpperCase();
    const key = randomBytes(32).toString('hex');
    const screenshotUrl = file ? await this.uploads.upload(file, 'complaints', 'authenticated') : undefined;
    await this.complaints.create({ ...data, ticketId, keyHash: hashKey(key), screenshotUrl });

    const link = `${process.env.CLIENT_URL}/chat/${ticketId}#${key}`;
    const emailed = await this.mail.send(
      data.email,
      `Your complaint ${ticketId}: private chat link`,
      `Hello,\n\nWe received your complaint "${data.subject}".\n\nUse this private link to chat with us and to come back later:\n${link}\n\nKeep this email. Anyone with the link can read your chat, so do not share it.\nNever send passwords or seed phrases in the chat.\n\nTicket: ${ticketId}`,
    );
    return { ticketId, key, emailed };
  }

   async findAll() {
    const counts = await this.unreadCounts();
    const list = await this.complaints.find().sort({ createdAt: -1 }).lean();
    return list.map((c) => ({ ...c, unread: counts.get(c.ticketId) || 0, unopened: !c.openedAt }));
  }

  async unread() {
    const counts = await this.unreadCounts();
    const unopened = await this.complaints.distinct('ticketId', { openedAt: null });
    const ids = [...new Set([...counts.keys(), ...unopened])];
    const found = await this.complaints.find({ ticketId: { $in: ids } }).select('ticketId subject');
    return found.map((c) => ({ ticketId: c.ticketId, subject: c.subject, count: counts.get(c.ticketId) || 1 }));
  }

  setStatus(ticketId: string, status: string) {
    return this.complaints.findOneAndUpdate({ ticketId }, { status }, { new: true });
  }

  findOne(ticketId: string) {
    return this.complaints.findOne({ ticketId });
  }

   private async unreadCounts() {
    const groups = await this.messages.aggregate([
      { $match: { sender: 'visitor', readAt: null } },
      { $group: { _id: '$ticketId', count: { $sum: 1 } } },
    ]);
    return new Map<string, number>(groups.map((g) => [g._id, g.count]));
  }

}