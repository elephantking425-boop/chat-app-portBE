import { BadRequestException, Controller, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AdminGuard } from '../auth/admin.guard';
import { imageOptions, UploadsService, documentOptions  } from './uploads.service';

@Controller('uploads')
export class UploadsController {
  constructor(private uploads: UploadsService) {}

  @UseGuards(AdminGuard)
  @Post()
  @UseInterceptors(FileInterceptor('image', imageOptions))
  async upload(@UploadedFile() file?: Express.Multer.File) {
    if (!file) throw new BadRequestException('No image');
    return { url: await this.uploads.upload(file, 'portfolio') };
  }

    @UseGuards(AdminGuard)
  @Post('document')
  @UseInterceptors(FileInterceptor('file', documentOptions))
  async document(@UploadedFile() file?: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file');
    return { url: await this.uploads.uploadDocument(file) };
  }
}