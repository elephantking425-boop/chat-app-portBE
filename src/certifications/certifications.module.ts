import { Body, Controller, Delete, Get, Injectable, Module, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InjectModel, MongooseModule } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AdminGuard } from '../auth/admin.guard';
import { ItemDto, ItemsService } from '../items.shared';
import { Item, models } from '../schemas';

@Injectable()
class CertificationsService extends ItemsService {
  constructor(@InjectModel(Item.name) model: Model<Item>) { super(model, 'certification'); }
}

@Controller('certifications')
class CertificationsController {
  constructor(private service: CertificationsService) {}
  @Get() findAll() { return this.service.findAll(); }
  @UseGuards(AdminGuard) @Post() create(@Body() dto: ItemDto) { return this.service.create(dto); }
  @UseGuards(AdminGuard) @Patch(':id') update(@Param('id') id: string, @Body() dto: ItemDto) { return this.service.update(id, dto); }
  @UseGuards(AdminGuard) @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}

@Module({
  imports: [MongooseModule.forFeature(models)],
  controllers: [CertificationsController],
  providers: [CertificationsService],
})
export class CertificationsModule {}