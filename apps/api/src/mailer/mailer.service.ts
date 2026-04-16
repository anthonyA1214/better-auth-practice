import { Injectable } from '@nestjs/common';
import { MailerService as NestMailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailerService {
  constructor(private nestMailerService: NestMailerService) {}

  async sendVerificationEmail(to: string, token: string) {
    // dummy send please
    await this.nestMailerService.sendMail({
      to,
      subject: 'Verify your email',
      template: 'verification-email', // Assuming you have a template named 'verification-email'
      text: `Please verify your email using this token: ${token}`,
    });
  }
}
