import { Model } from 'mongoose';
import { Item } from '../schemas';
import { ItemsService } from '../items.shared';
export declare class ExperienceService extends ItemsService {
    constructor(model: Model<Item>);
}
