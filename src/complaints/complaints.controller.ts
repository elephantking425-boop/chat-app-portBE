import { Body, Controller, Get, Param, Patch, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import { IsEmail, IsIn, IsString, MaxLength, MinLength } from 'class-validator';
import { AdminGuard } from '../auth/admin.guard';
import { imageOptions } from '../uploads/uploads.service';
import { ComplaintsService } from './complaints.service';

class ComplaintDto {
  @IsEmail() email!: string;
  @IsString() @MinLength(3) @MaxLength(120) subject!: string;
  @IsString() @MinLength(10) @MaxLength(3000) details!: string;
}

class StatusDto {
  @IsIn(['open', 'in-progress', 'closed']) status!: string;
}

@Controller('complaints')    
export class ComplaintsController {
  constructor(private service: ComplaintsService) {}

  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post()
  @UseInterceptors(FileInterceptor('screenshot', imageOptions))
  create(@Body() dto: ComplaintDto, @UploadedFile() file?: Express.Multer.File) {
    return this.service.create(dto, file);
  }

  @UseGuards(AdminGuard)
  @Get()
  findAll() {
    return this.service.findAll();
  }

@UseGuards(AdminGuard)
  @Get('unread')
  unread() { return this.service.unread(); }


  @UseGuards(AdminGuard)
  @Get(':ticketId')
  findOne(@Param('ticketId') ticketId: string) {
    return this.service.findOne(ticketId);
  }



  @UseGuards(AdminGuard)
  @Patch(':ticketId')
  setStatus(@Param('ticketId') ticketId: string, @Body() dto: StatusDto) {
    return this.service.setStatus(ticketId, dto.status);
  }
}