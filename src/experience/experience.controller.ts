import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { ItemDto } from '../items.shared';
import { ExperienceService } from './experience.service';

@Controller('experience')
export class ExperienceController {
  constructor(private service: ExperienceService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @UseGuards(AdminGuard)
  @Post()
  create(@Body() dto: ItemDto) {
    return this.service.create(dto);
  }

  @UseGuards(AdminGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: ItemDto) {
    return this.service.update(id, dto);
  }

  @UseGuards(AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}