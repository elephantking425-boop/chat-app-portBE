import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { models } from '../schemas';
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';

@Module({
  imports: [MongooseModule.forFeature(models)],
  providers: [ChatGateway, ChatService],
})
export class ChatModule {}