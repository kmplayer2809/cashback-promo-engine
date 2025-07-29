import type { CashbackConfig } from "./config.js";

/** Cashback của một giao dịch (VND): làm tròn xuống, không vượt max_per_tx. */
export function cashbackFor(amount: number, cfg: CashbackConfig): number {
  if (amount <= 0) return 0;
  return Math.min(Math.floor((amount * cfg.rate_percent) / 100), cfg.max_per_tx);
}


// == ghi chú thay đổi ==
// - Log mã giao dịch khi trả cashback
// - Log mã giao dịch khi trả cashback
// - Log mã giao dịch khi trả cashback
// - Thêm metric tổng cashback mỗi giờ
// - Bỏ qua giao dịch số tiền âm
// - Dùng idempotency key cố định khi ghi có cashback
// - Dùng idempotency key cố định khi ghi có cashback
// - Thêm test cashback làm tròn xuống
// - Bỏ qua giao dịch số tiền âm
