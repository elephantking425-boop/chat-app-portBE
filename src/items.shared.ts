import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min, IsDateString, IsUrl} from 'class-validator';
import { Model } from 'mongoose';
import { Item } from './schemas';

export class ItemDto {
  @IsString() @IsNotEmpty() title!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsInt() @Min(1) @Max(5) rating?: number;
  @IsOptional() @IsString() imageUrl?: string;
  @IsOptional() @IsDateString() date?: string;
  @IsOptional() @IsString() details?: string;
    @IsOptional() @IsUrl() link?: string;
  @IsOptional() @IsString() fileUrl?: string;
}

export class ItemsService {
  constructor(private model: Model<Item>, private type: string) {}

    findAll() {
    return this.model
      .find({ type: this.type, hackerId: 'main', approved: { $ne: false } })
      .sort({ date: -1, createdAt: -1 });
  }

  create(dto: ItemDto) {
    return this.model.create({ ...dto, type: this.type } as any);
  }
  update(id: string, dto: ItemDto) {
    return this.model.findOneAndUpdate({ _id: id, type: this.type }, { ...dto } as any, { new: true });
  }

  remove(id: string) {
    return this.model.findOneAndDelete({ _id: id, type: this.type });
  }

    findAllAdmin() {
    return this.model.find({ type: this.type, hackerId: 'main' }).sort({ createdAt: -1 });
  }

    submit(d: { name: string; text: string; rating: number }) {
    return this.model.create({
      type: this.type, title: d.name, description: d.text, rating: d.rating,
      date: new Date(), approved: false,
    } as any);
  }

  approve(id: string) {
    return this.model.findOneAndUpdate({ _id: id, type: this.type }, { approved: true }, { new: true });
  }


}