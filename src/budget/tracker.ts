export interface BudgetConfig {
  daily_cap_vnd: number;
  stop_threshold_percent: number;
}

/** Theo dõi ngân sách chiến dịch trong ngày; dừng trả thưởng khi còn dưới ngưỡng. */
export class BudgetTracker {
  private spent = 0;

  constructor(private readonly cfg: BudgetConfig) {}

  remaining(): number {
    return this.cfg.daily_cap_vnd - this.spent;
  }

  canSpend(amount: number): boolean {
    const floor = (this.cfg.daily_cap_vnd * this.cfg.stop_threshold_percent) / 100;
    return this.remaining() - amount >= floor;
  }

  spend(amount: number): void {
    if (!this.canSpend(amount)) throw new Error("chiến dịch đã hết ngân sách");
    this.spent += amount;
  }
}


// == ghi chú thay đổi ==
// - Thêm metric ngân sách còn lại
// - Log khi chiến dịch chạm ngưỡng ngân sách
// - Thêm test ngưỡng dừng chiến dịch
// - Thêm metric ngân sách còn lại
// - Reset ngân sách lúc 0 giờ giờ Việt Nam
// - Thêm test ngưỡng dừng chiến dịch
// - Reset ngân sách lúc 0 giờ giờ Việt Nam
// - Log khi chiến dịch chạm ngưỡng ngân sách
// - Thêm test ngưỡng dừng chiến dịch
