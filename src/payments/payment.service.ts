import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { StellarService } from '../common/stellar.service';
import { NotificationService } from '../notifications/notification.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PaymentService {
  constructor(
    private prisma: PrismaService,
    private stellarService: StellarService,
    private notificationService: NotificationService
  ) {}

  async createPayment(data: Prisma.TransactionCreateInput) {
    const tx = await this.prisma.transaction.create({ data });
    await this.notificationService.sendEmail('customer@example.com', 'Payment Initiated', `Your payment of ${data.amount} is being processed.`);
    return tx;
  }

  async initiateStellarTransfer(merchantId: string, amount: number, asset: string = 'USDC') {
    const merchant = await this.prisma.merchant.findUnique({ where: { id: merchantId } });
    if (!merchant) throw new Error('Merchant not found');

    const secret = process.env.STELLAR_SECRET || 'S-SECRET-EXAMPLE'; 
    
    const tx = await this.stellarService.buildPaymentTransaction(
      secret,
      merchant.walletAddress,
      amount.toString(),
      asset
    );

    const result = await this.stellarService.submitTransaction(tx);
    
    // Notify merchant
    await this.notificationService.sendSms(merchant.email, `Payment of ${amount} ${asset} received! Tx: ${result}`);

    return {
      txHash: result,
      status: 'SUBMITTED',
    };
  }

  async getTransaction(id: string) {
    return this.prisma.transaction.findUnique({ where: { id } });
  }

  async updateTransactionStatus(id: string, status: string) {
    const tx = await this.prisma.transaction.update({
      where: { id },
      data: { status },
    });

    if (status === 'COMPLETED') {
      await this.notificationService.sendWebhook('https://merchant-webhook.com', { txId: id, status: 'COMPLETED' });
    }

    return tx;
  }

  async getMerchantTransactions(merchantId: string) {
    return this.prisma.transaction.findMany({
      where: { merchantId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
