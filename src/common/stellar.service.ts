import { Injectable } from '@nestjs/common';
import StellarSdk from 'stellar-sdk';

@Injectable()
export class StellarService {
  private server = new StellarSdk.Horizon.Server('https://testnet.stellar.org');

  async getAccountInfo(accountId: string) {
    try {
      return await this.server.accounts().accountId(accountId).call();
    } catch (error) {
      throw new Error(`Failed to fetch account info for ${accountId}: ${error.message}`);
    }
  }

  async buildPaymentTransaction(sourceSecret: string, destinationId: string, amount: string, assetCode: string = 'USDC') {
    try {
      const sourceKeypair = StellarSdk.Keypair.fromSecret(sourceSecret);
      const sourceAccountId = sourceKeypair.publicKey();

      const transaction = new StellarSdk.TransactionBuilder(sourceAccountId, { fee: StellarSdk.minFee })
        .addOperation(StellarSdk.TransactionBuilder.PaymentOperation.singlePayment(
          destinationId,
          amount,
          assetCode
        ))
        .build();

      transaction.sign(sourceKeypair);
      return transaction;
    } catch (error) {
      throw new Error(`Failed to build transaction: ${error.message}`);
    }
  }

  async submitTransaction(transaction: StellarSdk.Transaction) {
    try {
      return await this.server.submitTransaction(transaction);
    } catch (error) {
      throw new Error(`Transaction submission failed: ${error.message}`);
    }
  }
}
