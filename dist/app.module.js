"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const mongoose_1 = require("@nestjs/mongoose");
const jwt_1 = require("@nestjs/jwt");
const throttler_1 = require("@nestjs/throttler");
const auth_module_1 = require("./auth/auth.module");
const uploads_module_1 = require("./uploads/uploads.module");
const settings_module_1 = require("./settings/settings.module");
const experience_module_1 = require("./experience/experience.module");
const cases_module_1 = require("./cases/cases.module");
const reviews_module_1 = require("./reviews/reviews.module");
const complaints_module_1 = require("./complaints/complaints.module");
const chat_module_1 = require("./chat/chat.module");
const schedule_1 = require("@nestjs/schedule");
const reminders_module_1 = require("./reminders.module");
const certifications_module_1 = require("./certifications/certifications.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forRoot(process.env.MONGODB_URI),
            jwt_1.JwtModule.register({ global: true }),
            schedule_1.ScheduleModule.forRoot(),
            reminders_module_1.RemindersModule,
            throttler_1.ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
            auth_module_1.AuthModule,
            uploads_module_1.UploadsModule,
            settings_module_1.SettingsModule,
            experience_module_1.ExperienceModule,
            cases_module_1.CasesModule,
            reviews_module_1.ReviewsModule,
            complaints_module_1.ComplaintsModule,
            chat_module_1.ChatModule,
            certifications_module_1.CertificationsModule,
        ],
        providers: [{ provide: core_1.APP_GUARD, useClass: throttler_1.ThrottlerGuard }],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map