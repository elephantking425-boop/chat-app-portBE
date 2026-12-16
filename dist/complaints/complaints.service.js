"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplaintsService = exports.hashKey = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const crypto_1 = require("crypto");
const mongoose_2 = require("mongoose");
const mail_service_1 = require("../mail.service");
const schemas_1 = require("../schemas");
const uploads_service_1 = require("../uploads/uploads.service");
const hashKey = (key) => (0, crypto_1.createHash)('sha256').update(key).digest('hex');
exports.hashKey = hashKey;
let ComplaintsService = class ComplaintsService {
    complaints;
    messages;
    uploads;
    mail;
    constructor(complaints, messages, uploads, mail) {
        this.complaints = complaints;
        this.messages = messages;
        this.uploads = uploads;
        this.mail = mail;
    }
    async create(data, file) {
        const ticketId = 'TKT-' + (0, crypto_1.randomBytes)(5).toString('hex').toUpperCase();
        const key = (0, crypto_1.randomBytes)(32).toString('hex');
        const screenshotUrl = file ? await this.uploads.upload(file, 'complaints', 'authenticated') : undefined;
        await this.complaints.create({ ...data, ticketId, keyHash: (0, exports.hashKey)(key), screenshotUrl });
        const link = `${process.env.CLIENT_URL}/chat/${ticketId}#${key}`;
        const emailed = await this.mail.send(data.email, `Your complaint ${ticketId}: private chat link`, `Hello,\n\nWe received your complaint "${data.subject}".\n\nUse this private link to chat with us and to come back later:\n${link}\n\nKeep this email. Anyone with the link can read your chat, so do not share it.\nNever send passwords or seed phrases in the chat.\n\nTicket: ${ticketId}`);
        return { ticketId, key, emailed };
    }
    async findAll() {
        const counts = await this.unreadCounts();
        const list = await this.complaints.find().sort({ createdAt: -1 }).lean();
        return list.map((c) => ({ ...c, unread: counts.get(c.ticketId) || 0, unopened: !c.openedAt }));
    }
    async unread() {
        const counts = await this.unreadCounts();
        const unopened = await this.complaints.distinct('ticketId', { openedAt: null });
        const ids = [...new Set([...counts.keys(), ...unopened])];
        const found = await this.complaints.find({ ticketId: { $in: ids } }).select('ticketId subject');
        return found.map((c) => ({ ticketId: c.ticketId, subject: c.subject, count: counts.get(c.ticketId) || 1 }));
    }
    setStatus(ticketId, status) {
        return this.complaints.findOneAndUpdate({ ticketId }, { status }, { new: true });
    }
    findOne(ticketId) {
        return this.complaints.findOne({ ticketId });
    }
    async unreadCounts() {
        const groups = await this.messages.aggregate([
            { $match: { sender: 'visitor', readAt: null } },
            { $group: { _id: '$ticketId', count: { $sum: 1 } } },
        ]);
        return new Map(groups.map((g) => [g._id, g.count]));
    }
};
exports.ComplaintsService = ComplaintsService;
exports.ComplaintsService = ComplaintsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(schemas_1.Complaint.name)),
    __param(1, (0, mongoose_1.InjectModel)(schemas_1.Message.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        uploads_service_1.UploadsService,
        mail_service_1.MailService])
], ComplaintsService);
//# sourceMappingURL=complaints.service.js.map