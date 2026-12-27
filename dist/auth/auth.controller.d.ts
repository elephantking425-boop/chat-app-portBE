import type { Response } from 'express';
import { AuthService } from './auth.service';
declare class LoginDto {
    email: string;
    password: string;
}
declare class PasswordDto {
    current: string;
    next: string;
}
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
    login(dto: LoginDto, res: Response): Promise<{
        ok: boolean;
    }>;
    password(dto: PasswordDto): Promise<{
        ok: boolean;
    }>;
    logout(res: Response): {
        ok: boolean;
    };
    me(): {
        role: string;
    };
    socketToken(): {
        token: string;
    };
}
export {};
