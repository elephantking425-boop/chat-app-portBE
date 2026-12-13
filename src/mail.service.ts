import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private logger = new Logger('Mail');

  async send(to: string, subject: string, text: string) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({ from: process.env.MAIL_FROM!, to, subject, text });
      if (error) this.logger.error(error.message);
      return !error;
    } catch (e) {
      this.logger.error(e);
      return false;
    }
  }
}    