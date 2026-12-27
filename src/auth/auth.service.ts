import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { Admin } from '../schemas';

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService, @InjectModel(Admin.name) private admins: Model<Admin>) {}

  private async check(password: string) {
    const saved = await this.admins.findOne();
    return bcrypt.compare(password, saved?.passwordHash ?? process.env.ADMIN_PASSWORD_HASH!);
  }

  async login(email: string, password: string) {
    if (!(await this.check(password)) || email !== process.env.ADMIN_EMAIL) {
      throw new UnauthorizedException('Invalid login');
    }
    return this.jwt.sign({ role: 'admin' }, { secret: process.env.JWT_SECRET, expiresIn: '1d' });
  }

  async changePassword(current: string, next: string) {
    if (!(await this.check(current))) throw new UnauthorizedException('Current password is wrong');
    const passwordHash = await bcrypt.hash(next, 12);
    await this.admins.updateOne({}, { passwordHash }, { upsert: true });
    return { ok: true };
  }
  
  socketToken() {
    return this.jwt.sign({ role: 'admin' }, { secret: process.env.JWT_SECRET, expiresIn: '1h' });
  }

}