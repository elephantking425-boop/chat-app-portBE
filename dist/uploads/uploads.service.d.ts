export declare const documentOptions: {
    limits: {
        fileSize: number;
    };
    fileFilter: (_req: any, file: Express.Multer.File, cb: any) => any;
};
export declare const imageOptions: {
    limits: {
        fileSize: number;
    };
    fileFilter: (_req: any, file: Express.Multer.File, cb: any) => any;
};
export declare class UploadsService {
    upload(file: Express.Multer.File, folder: string, type?: 'upload' | 'authenticated'): Promise<string>;
    uploadDocument(file: Express.Multer.File): Promise<string>;
}
