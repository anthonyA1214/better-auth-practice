import { Module } from '@nestjs/common';
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import * as schema from '../drizzle/schemas';
import { db } from 'src/utils/db';
import { MailerService } from 'src/mailer/mailer.service';
import { MailerModule } from 'src/mailer/mailer.module';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    MailerModule,
    BetterAuthModule.forRootAsync({
      imports: [MailerModule],
      inject: [MailerService],
      useFactory: (mailerService: MailerService) => ({
        auth: betterAuth({
          database: drizzleAdapter(db, {
            provider: 'pg', // or "mysql", "sqlite"
            schema: schema,
          }),
          trustedOrigins: ['http://localhost:3000'],
          emailAndPassword: {
            enabled: true,
            requireEmailVerification: true,
          },
          emailVerification: {
            // eslint-disable-next-line @typescript-eslint/require-await
            sendVerificationEmail: async ({ user, url, token }, request) => {
              void mailerService.sendVerificationEmail(user.email, token);
            },
            sendOnSignUp: true,
          },
        }),
        bodyParser: {
          json: { limit: '2mb' },
          urlencoded: { limit: '2mb', extended: true },
          rawBody: true,
        },
      }),
    }),
  ],
  exports: [BetterAuthModule],
  controllers: [AuthController],
})
export class AuthModule {}
