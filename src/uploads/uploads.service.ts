import { BadRequestException, Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { randomBytes } from 'crypto';

export const documentOptions = {
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req: any, file: Express.Multer.File, cb: any) =>
    file.mimetype === 'application/pdf' ? cb(null, true) : cb(new BadRequestException('PDF only'), false),
};

export const imageOptions = {
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req: any, file: Express.Multer.File, cb: any) =>
    /^image\/(png|jpe?g|webp)$/.test(file.mimetype)
      ? cb(null, true)
      : cb(new BadRequestException('Images only'), false),
};

@Injectable()
export class UploadsService {
  upload(file: Express.Multer.File, folder: string, type: 'upload' | 'authenticated' = 'upload') {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    return new Promise<string>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder, type }, (err, result) => (result ? resolve(result.secure_url) : reject(err)))
        .end(file.buffer);
    });
  }

    uploadDocument(file: Express.Multer.File) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    return new Promise<string>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { resource_type: 'raw', public_id: `documents/${randomBytes(8).toString('hex')}.pdf` },
          (err, result) => (result ? resolve(result.secure_url) : reject(err)),
        )
        .end(file.buffer);
    });
  }
}