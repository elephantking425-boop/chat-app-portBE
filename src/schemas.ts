import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true, minimize: false })
export class Site {
  @Prop({ default: 'main', unique: true }) hackerId!: string;
  @Prop({ type: Object, default: {} }) profile!: Record<string, unknown>;
  @Prop({ type: Object, default: {} }) contact!: Record<string, unknown>;
  @Prop({ type: Object, default: {} }) theme!: Record<string, unknown>;
}

@Schema({ timestamps: true })
export class Item {
  @Prop({ default: 'main', index: true }) hackerId!: string;
  @Prop({ required: true, enum: ['experience', 'case', 'review', 'certification'] }) type!: string;
  @Prop({ required: true }) title!: string;
  @Prop() description?: string;
  @Prop({ min: 1, max: 5 }) rating?: number;
  @Prop() imageUrl?: string;
  @Prop() date?: Date;
  @Prop() details?: string;
  @Prop({ default: true }) approved!: boolean;
  @Prop() link?: string;
  @Prop() fileUrl?: string;
}

@Schema({ timestamps: true })
export class Complaint {
  @Prop({ default: 'main' }) hackerId!: string;
  @Prop({ required: true, unique: true }) ticketId!: string;
  @Prop({ required: true, select: false }) keyHash!: string;
  @Prop({ required: true }) email!: string;
  @Prop({ required: true }) subject!: string;
  @Prop({ required: true }) details!: string;
  @Prop() screenshotUrl?: string;
  @Prop({ default: 'open', enum: ['open', 'in-progress', 'closed'] }) status!: string;
  @Prop() openedAt?: Date;
  @Prop() remindedAt?: Date;
}

@Schema()
export class Message {
  @Prop({ required: true, index: true }) ticketId!: string;
  @Prop({ required: true, enum: ['admin', 'visitor'] }) sender!: string;
  @Prop({ required: true, maxlength: 2000 }) text!: string;
  // deleted automatically 2 days after sending
  @Prop({ type: Date, default: Date.now, expires: 172800 }) createdAt!: Date;
  @Prop() readAt?: Date;
  @Prop() remindedAt?: Date;
}

@Schema()    
export class Admin {
  @Prop({ required: true }) passwordHash!: string;
}

export const models = [Site, Item, Complaint, Message, Admin].map((m) => ({
  name: m.name,
  schema: SchemaFactory.createForClass(m as any),
}));