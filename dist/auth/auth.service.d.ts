import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { Admin } from '../schemas';
export declare class AuthService {
    private jwt;
    private admins;
    constructor(jwt: JwtService, admins: Model<Admin>);
    private check;
    login(email: string, password: string): Promise<string>;
    changePassword(current: string, next: string): Promise<{
        ok: boolean;
    }>;
    socketToken(): string;
}
