import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Complaint, Message } from '../schemas';
import { hashKey } from '../complaints/complaints.service';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Complaint.name) private complaints: Model<Complaint>,
    @InjectModel(Message.name) private messages: Model<Message>,
  ) {}

  canAccess(ticketId: string, key: string) {
    return this.complaints.exists({ ticketId, keyHash: hashKey(key) });
  }

 async markRead(ticketId: string, reader: string) {
    const sender = reader === 'admin' ? 'visitor' : 'admin';
    await this.messages.updateMany({ ticketId, sender, readAt: null }, { readAt: new Date() });
    if (reader === 'admin') await this.complaints.updateOne({ ticketId }, { openedAt: new Date() });
  }

  history(ticketId: string) {
    return this.messages.find({ ticketId }).sort({ createdAt: 1 });
  }

  save(ticketId: string, sender: string, text: string) {
    return this.messages.create({ ticketId, sender, text });
  }
}