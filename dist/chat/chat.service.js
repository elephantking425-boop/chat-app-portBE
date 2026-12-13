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
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const schemas_1 = require("../schemas");
const complaints_service_1 = require("../complaints/complaints.service");
let ChatService = class ChatService {
    complaints;
    messages;
    constructor(complaints, messages) {
        this.complaints = complaints;
        this.messages = messages;
    }
    canAccess(ticketId, key) {
        return this.complaints.exists({ ticketId, keyHash: (0, complaints_service_1.hashKey)(key) });
    }
    async markRead(ticketId, reader) {
        const sender = reader === 'admin' ? 'visitor' : 'admin';
        await this.messages.updateMany({ ticketId, sender, readAt: null }, { readAt: new Date() });
        if (reader === 'admin')
            await this.complaints.updateOne({ ticketId }, { openedAt: new Date() });
    }
    history(ticketId) {
        return this.messages.find({ ticketId }).sort({ createdAt: 1 });
    }
    save(ticketId, sender, text) {
        return this.messages.create({ ticketId, sender, text });
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(schemas_1.Complaint.name)),
    __param(1, (0, mongoose_1.InjectModel)(schemas_1.Message.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], ChatService);
//# sourceMappingURL=chat.service.js.map