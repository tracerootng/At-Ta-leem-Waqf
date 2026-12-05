import { BANK_DETAILS, DonationCategoryId } from '../data/foundationData';

/**
 * Payment Architecture Adapter
 * --------------------------------------------------------------------------
 * Currently active: Manual Non-Interest Bank Transfer (Jaiz Bank).
 * Structured with a clean PaymentGatewayAdapter interface so future online
 * payment processors (e.g., Paystack, Flutterwave, Remita, or Jaiz Bank API)
 * can be integrated without refactoring the donation UI or allocation logic.
 */

export type PaymentChannelMode = 'manual-bank-transfer' | 'online-gateway-future';

export interface DonationIntent {
  categoryId: DonationCategoryId;
  amountNgn: number | null;
  narration: string;
  donorName?: string;
}

export interface DonationTransferInstruction {
  channel: PaymentChannelMode;
  bankName: string;
  accountName: string;
  accountNumber: string;
  suggestedNarration: string;
  referenceId: string;
  amountFormatted: string;
}

export interface PaymentGatewayAdapter {
  readonly mode: PaymentChannelMode;
  readonly displayName: string;
  prepareContribution(intent: DonationIntent): DonationTransferInstruction;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export class ManualBankTransferAdapter implements PaymentGatewayAdapter {
  readonly mode: PaymentChannelMode = 'manual-bank-transfer';
  readonly displayName = 'Direct Jaiz Bank Transfer (Manual Verification)';

  prepareContribution(intent: DonationIntent): DonationTransferInstruction {
    const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `${intent.narration}-${dateStamp}-${suffix}`;

    return {
      channel: this.mode,
      bankName: BANK_DETAILS.bankName,
      accountName: BANK_DETAILS.accountName,
      accountNumber: BANK_DETAILS.accountNumber,
      suggestedNarration: intent.narration,
      referenceId,
      amountFormatted:
        intent.amountNgn && intent.amountNgn > 0
          ? formatNaira(intent.amountNgn)
          : 'Open Amount (Donor Discretion)',
    };
  }
}

export const activePaymentAdapter: PaymentGatewayAdapter = new ManualBankTransferAdapter();
