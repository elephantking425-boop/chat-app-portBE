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
Object.defineProperty(exports, "__esModule", { value: true });
exports.models = exports.Admin = exports.Message = exports.Complaint = exports.Item = exports.Site = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Site = class Site {
    hackerId;
    profile;
    contact;
    theme;
};
exports.Site = Site;
__decorate([
    (0, mongoose_1.Prop)({ default: 'main', unique: true }),
    __metadata("design:type", String)
], Site.prototype, "hackerId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], Site.prototype, "profile", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], Site.prototype, "contact", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], Site.prototype, "theme", void 0);
exports.Site = Site = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, minimize: false })
], Site);
let Item = class Item {
    hackerId;
    type;
    title;
    description;
    rating;
    imageUrl;
    date;
    details;
    approved;
    link;
    fileUrl;
};
exports.Item = Item;
__decorate([
    (0, mongoose_1.Prop)({ default: 'main', index: true }),
    __metadata("design:type", String)
], Item.prototype, "hackerId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['experience', 'case', 'review', 'certification'] }),
    __metadata("design:type", String)
], Item.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Item.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Item.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 1, max: 5 }),
    __metadata("design:type", Number)
], Item.prototype, "rating", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Item.prototype, "imageUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Item.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Item.prototype, "details", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], Item.prototype, "approved", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Item.prototype, "link", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Item.prototype, "fileUrl", void 0);
exports.Item = Item = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Item);
let Complaint = class Complaint {
    hackerId;
    ticketId;
    keyHash;
    email;
    subject;
    details;
    screenshotUrl;
    status;
    openedAt;
    remindedAt;
};
exports.Complaint = Complaint;
__decorate([
    (0, mongoose_1.Prop)({ default: 'main' }),
    __metadata("design:type", String)
], Complaint.prototype, "hackerId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], Complaint.prototype, "ticketId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, select: false }),
    __metadata("design:type", String)
], Complaint.prototype, "keyHash", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Complaint.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Complaint.prototype, "subject", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Complaint.prototype, "details", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Complaint.prototype, "screenshotUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'open', enum: ['open', 'in-progress', 'closed'] }),
    __metadata("design:type", String)
], Complaint.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Complaint.prototype, "openedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Complaint.prototype, "remindedAt", void 0);
exports.Complaint = Complaint = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Complaint);
let Message = class Message {
    ticketId;
    sender;
    text;
    createdAt;
    readAt;
    remindedAt;
};
exports.Message = Message;
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Message.prototype, "ticketId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['admin', 'visitor'] }),
    __metadata("design:type", String)
], Message.prototype, "sender", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, maxlength: 2000 }),
    __metadata("design:type", String)
], Message.prototype, "text", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: Date.now, expires: 172800 }),
    __metadata("design:type", Date)
], Message.prototype, "createdAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Message.prototype, "readAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Message.prototype, "remindedAt", void 0);
exports.Message = Message = __decorate([
    (0, mongoose_1.Schema)()
], Message);
let Admin = class Admin {
    passwordHash;
};
exports.Admin = Admin;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Admin.prototype, "passwordHash", void 0);
exports.Admin = Admin = __decorate([
    (0, mongoose_1.Schema)()
], Admin);
exports.models = [Site, Item, Complaint, Message, Admin].map((m) => ({
    name: m.name,
    schema: mongoose_1.SchemaFactory.createForClass(m),
}));
//# sourceMappingURL=schemas.js.map