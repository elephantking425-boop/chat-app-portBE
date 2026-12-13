import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item } from '../schemas';
import { ItemsService } from '../items.shared';

@Injectable()
export class ExperienceService extends ItemsService {
  constructor(@InjectModel(Item.name) model: Model<Item>) {
    super(model, 'experience');
  }
}