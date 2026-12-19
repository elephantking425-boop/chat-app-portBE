"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadsService = exports.imageOptions = exports.documentOptions = void 0;
const common_1 = require("@nestjs/common");
const cloudinary_1 = require("cloudinary");
const crypto_1 = require("crypto");
exports.documentOptions = {
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => file.mimetype === 'application/pdf' ? cb(null, true) : cb(new common_1.BadRequestException('PDF only'), false),
};
exports.imageOptions = {
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => /^image\/(png|jpe?g|webp)$/.test(file.mimetype)
        ? cb(null, true)
        : cb(new common_1.BadRequestException('Images only'), false),
};
let UploadsService = class UploadsService {
    upload(file, folder, type = 'upload') {
        cloudinary_1.v2.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
        return new Promise((resolve, reject) => {
            cloudinary_1.v2.uploader
                .upload_stream({ folder, type }, (err, result) => (result ? resolve(result.secure_url) : reject(err)))
                .end(file.buffer);
        });
    }
    uploadDocument(file) {
        cloudinary_1.v2.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
        return new Promise((resolve, reject) => {
            cloudinary_1.v2.uploader
                .upload_stream({ resource_type: 'raw', public_id: `documents/${(0, crypto_1.randomBytes)(8).toString('hex')}.pdf` }, (err, result) => (result ? resolve(result.secure_url) : reject(err)))
                .end(file.buffer);
        });
    }
};
exports.UploadsService = UploadsService;
exports.UploadsService = UploadsService = __decorate([
    (0, common_1.Injectable)()
], UploadsService);
//# sourceMappingURL=uploads.service.js.map