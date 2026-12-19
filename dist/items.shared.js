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
exports.ItemsService = exports.ItemDto = void 0;
const class_validator_1 = require("class-validator");
class ItemDto {
    title;
    description;
    rating;
    imageUrl;
    date;
    details;
    link;
    fileUrl;
}
exports.ItemDto = ItemDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], ItemDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ItemDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(5),
    __metadata("design:type", Number)
], ItemDto.prototype, "rating", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ItemDto.prototype, "imageUrl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ItemDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ItemDto.prototype, "details", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)(),
    __metadata("design:type", String)
], ItemDto.prototype, "link", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ItemDto.prototype, "fileUrl", void 0);
class ItemsService {
    model;
    type;
    constructor(model, type) {
        this.model = model;
        this.type = type;
    }
    findAll() {
        return this.model
            .find({ type: this.type, hackerId: 'main', approved: { $ne: false } })
            .sort({ date: -1, createdAt: -1 });
    }
    create(dto) {
        return this.model.create({ ...dto, type: this.type });
    }
    update(id, dto) {
        return this.model.findOneAndUpdate({ _id: id, type: this.type }, { ...dto }, { new: true });
    }
    remove(id) {
        return this.model.findOneAndDelete({ _id: id, type: this.type });
    }
    findAllAdmin() {
        return this.model.find({ type: this.type, hackerId: 'main' }).sort({ createdAt: -1 });
    }
    submit(d) {
        return this.model.create({
            type: this.type, title: d.name, description: d.text, rating: d.rating,
            date: new Date(), approved: false,
        });
    }
    approve(id) {
        return this.model.findOneAndUpdate({ _id: id, type: this.type }, { approved: true }, { new: true });
    }
}
exports.ItemsService = ItemsService;
//# sourceMappingURL=items.shared.js.map