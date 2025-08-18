import { cashbackFor } from "./calculator.js";
import type { CashbackConfig } from "./config.js";

export interface Payment {
  id: string;
  walletId: string;
  amount: number;
  paidAt: Date;
}

export interface WalletCredit {
  credit(walletId: string, amount: number, idempotencyKey: string): Promise<void>;
}

/**
 * Giao dịch đã qua settle_delay_minutes kể từ lúc thanh toán thì mới được trả cashback.
 * Khoảng chờ phải >= settle_after_minutes của sổ cái (ADR-014): trước đó giao dịch còn bị đảo được.
 */
export function isDue(p: Payment, cfg: CashbackConfig, now: Date): boolean {
  return now.getTime() - p.paidAt.getTime() >= cfg.settle_delay_minutes * 60_000;
}

export async function payDue(payments: Payment[], cfg: CashbackConfig, wallet: WalletCredit, now = new Date()): Promise<number> {
  let paid = 0;
  for (const p of payments) {
    if (!isDue(p, cfg, now)) continue;
    const amount = cashbackFor(p.amount, cfg);
    if (amount > 0) {
      await wallet.credit(p.walletId, amount, `cashback:${p.id}`);
      paid += amount;
    }
  }
  return paid;
}


// == ghi chú thay đổi ==
// - Dùng idempotency key cố định khi ghi có cashback
// - Thêm metric tổng cashback mỗi giờ
// - Thêm metric tổng cashback mỗi giờ
// - Thêm metric tổng cashback mỗi giờ
// - Sửa typo trong comment
// - Log mã giao dịch khi trả cashback
// - Dùng idempotency key cố định khi ghi có cashback
// - Sửa typo trong comment
// - Bỏ qua giao dịch số tiền âm
// - Bỏ qua giao dịch số tiền âm
// - Log mã giao dịch khi trả cashback
// - Log mã giao dịch khi trả cashback
// - Thêm metric tổng cashback mỗi giờ
// - Dùng idempotency key cố định khi ghi có cashback
