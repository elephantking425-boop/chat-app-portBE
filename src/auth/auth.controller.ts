import { Body, Controller, Get, Patch, Post, Res, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { IsEmail, IsString, MinLength } from 'class-validator';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { AdminGuard } from './admin.guard';

class LoginDto {
  @IsEmail() email!: string;
  @IsString() password!: string;
}

class PasswordDto {
  @IsString() current!: string;
  @IsString() @MinLength(8) next!: string;
}

const cookie = () => ({
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
});

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const token = await this.auth.login(dto.email, dto.password);
    res.cookie('admin_token', token, { ...cookie(), maxAge: 86400000 });
    return { ok: true };
  }
    

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @UseGuards(AdminGuard)
  @Patch('password')
  password(@Body() dto: PasswordDto) {
    return this.auth.changePassword(dto.current, dto.next);
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('admin_token', cookie());
    return { ok: true };
  }

  @UseGuards(AdminGuard)
  @Get('me')
  me() {
    return { role: 'admin' };
  }
  @UseGuards(AdminGuard)
  @Get('socket-token')
  socketToken() {
    return { token: this.auth.socketToken() };
  }

}