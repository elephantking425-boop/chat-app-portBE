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
exports.RemindersModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const schedule_1 = require("@nestjs/schedule");
const mongoose_2 = require("mongoose");
const mail_service_1 = require("./mail.service");
const schemas_1 = require("./schemas");
let RemindersService = class RemindersService {
    complaints;
    messages;
    mail;
    constructor(complaints, messages, mail) {
        this.complaints = complaints;
        this.messages = messages;
        this.mail = mail;
    }
    async run() {
        const old = { $lte: new Date(Date.now() - 3600000) };
        const admin = process.env.ADMIN_EMAIL;
        for (const c of await this.complaints.find({ openedAt: null, remindedAt: null, createdAt: old })) {
            if (await this.mail.send(admin, 'Reminder: unopened complaint', `Ticket ${c.ticketId} has not been opened.`))
                await this.complaints.updateOne({ _id: c._id }, { remindedAt: new Date() });
        }
        for (const sender of ['visitor', 'admin']) {
            const filter = { sender, readAt: null, remindedAt: null };
            for (const ticketId of await this.messages.distinct('ticketId', { ...filter, createdAt: old })) {
                const complaint = await this.complaints.findOne({ ticketId });
                if (!complaint)
                    continue;
                const to = sender === 'visitor' ? admin : complaint.email;
                const text = sender === 'visitor'
                    ? `Unread message on ticket ${ticketId}.`
                    : `You have an unread reply on ticket ${ticketId}. Open the private link from your first email.`;
                if (await this.mail.send(to, 'Reminder: unread message', text))
                    await this.messages.updateMany({ ...filter, ticketId }, { remindedAt: new Date() });
            }
        }
    }
};
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_5_MINUTES),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RemindersService.prototype, "run", null);
RemindersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(schemas_1.Complaint.name)),
    __param(1, (0, mongoose_1.InjectModel)(schemas_1.Message.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mail_service_1.MailService])
], RemindersService);
let RemindersModule = class RemindersModule {
};
exports.RemindersModule = RemindersModule;
exports.RemindersModule = RemindersModule = __decorate([
    (0, common_1.Module)({ imports: [mongoose_1.MongooseModule.forFeature(schemas_1.models)], providers: [RemindersService, mail_service_1.MailService] })
], RemindersModule);
//# sourceMappingURL=reminders.module.js.map