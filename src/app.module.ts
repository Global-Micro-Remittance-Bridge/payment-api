import { Module } from '@nestjs/common';
import { PrismaService } from './common/prisma.service';
import { StellarService } from './common/stellar.service';
import { MerchantModule } from './merchants/merchant.module';
import { PaymentModule } from './payments/payment.module';
import { AnchorModule } from './anchors/anchor.module';
import { NotificationModule } from './notifications/notification.module';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './auth/jwt.strategy';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'supersecretkey123',
      signOptions: { expiresIn: '1d' },
    }),
    MerchantModule,
    PaymentModule,
    AnchorModule,
    NotificationModule,
  ],
  providers: [PrismaService, StellarService, JwtStrategy],
  exports: [PrismaService, StellarService],
})
export class AppModule {}
