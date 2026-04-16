import { Injectable } from '@nestjs/common';
import { MailerService as NestMailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailerService {
  constructor(private nestMailerService: NestMailerService) {}

  async sendVerificationEmail(to: string, url: string) {
    // dummy send please
    await this.nestMailerService.sendMail({
      to,
      subject: 'Verify your email',
      template: 'verification-email',
      context: {
        url,
      },
    });
  }
}
