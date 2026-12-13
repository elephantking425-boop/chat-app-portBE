import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { IsObject, IsOptional } from 'class-validator';
import { AdminGuard } from '../auth/admin.guard';
import { SettingsService } from './settings.service';

class SettingsDto {
  @IsOptional() @IsObject() profile?: Record<string, unknown>;
  @IsOptional() @IsObject() contact?: Record<string, unknown>;
  @IsOptional() @IsObject() theme?: Record<string, unknown>;
}

@Controller('settings')
export class SettingsController {
  constructor(private settings: SettingsService) {}

  @Get()
  get() {
    return this.settings.get();
  }

  @UseGuards(AdminGuard)
  @Put()
  save(@Body() dto: SettingsDto) {
    return this.settings.save(dto);
  }
}