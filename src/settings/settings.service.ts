import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Site } from '../schemas';

@Injectable()
export class SettingsService {
  constructor(@InjectModel(Site.name) private sites: Model<Site>) {}

  get() {
    return this.sites.findOne({ hackerId: 'main' });
  }

  save(data: object) {
    return this.sites.findOneAndUpdate({ hackerId: 'main' }, { $set: data }, { upsert: true, new: true });
  }
}