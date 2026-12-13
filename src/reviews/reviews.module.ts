import { Body, Controller, Delete, Get, Injectable, Module, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InjectModel, MongooseModule } from '@nestjs/mongoose';
import { Throttle } from '@nestjs/throttler';
import { IsInt, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { Model } from 'mongoose';
import { AdminGuard } from '../auth/admin.guard';
import { ItemDto, ItemsService } from '../items.shared';
import { Item, models } from '../schemas';

class ReviewSubmitDto {
  @IsString() @MinLength(2) @MaxLength(60) name!: string;
  @IsString() @MinLength(10) @MaxLength(1000) text!: string;
  @IsInt() @Min(1) @Max(5) rating!: number;
}

@Injectable()
class ReviewsService extends ItemsService {
  constructor(@InjectModel(Item.name) model: Model<Item>) { super(model, 'review'); }
}

@Controller('reviews')
class ReviewsController {
  constructor(private service: ReviewsService) {}

  @Get() findAll() { return this.service.findAll(); }

  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('submit')
  async submit(@Body() dto: ReviewSubmitDto) { await this.service.submit(dto); return { ok: true }; }

  @UseGuards(AdminGuard) @Get('all') findAllAdmin() { return this.service.findAllAdmin(); }
  @UseGuards(AdminGuard) @Patch(':id/approve') approve(@Param('id') id: string) { return this.service.approve(id); }
  @UseGuards(AdminGuard) @Post() create(@Body() dto: ItemDto) { return this.service.create(dto); }
  @UseGuards(AdminGuard) @Patch(':id') update(@Param('id') id: string, @Body() dto: ItemDto) { return this.service.update(id, dto); }
  @UseGuards(AdminGuard) @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}

@Module({ imports: [MongooseModule.forFeature(models)], controllers: [ReviewsController], providers: [ReviewsService] })
export class ReviewsModule {}