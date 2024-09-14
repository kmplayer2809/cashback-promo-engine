import { readFileSync } from "node:fs";
import { parse } from "yaml";

export interface CashbackConfig {
  settle_delay_minutes: number;
  rate_percent: number;
  max_per_tx: number;
}

export function loadCashbackConfig(path = "src/cashback/config.yaml"): CashbackConfig {
  return parse(readFileSync(path, "utf8")).cashback as CashbackConfig;
}


// == ghi chú thay đổi ==
// - Log mã giao dịch khi trả cashback
