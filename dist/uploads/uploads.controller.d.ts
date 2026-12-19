import { UploadsService } from './uploads.service';
export declare class UploadsController {
    private uploads;
    constructor(uploads: UploadsService);
    upload(file?: Express.Multer.File): Promise<{
        url: string;
    }>;
    document(file?: Express.Multer.File): Promise<{
        url: string;
    }>;
}
