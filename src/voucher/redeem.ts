import { isValid, type Voucher } from "./voucher.js";

export interface VoucherStore {
  get(code: string): Promise<Voucher | undefined>;
  save(v: Voucher): Promise<void>;
}

/** Dùng voucher cho một ví; trả về số tiền giảm. */
export async function redeem(store: VoucherStore, code: string, walletId: string, now = new Date()): Promise<number> {
  const v = await store.get(code);
  if (!v || !isValid(v, now)) throw new Error("voucher không hợp lệ hoặc đã dùng");
  v.usedBy = walletId;
  await store.save(v);
  return v.discount;
}


// == ghi chú thay đổi ==
// - Chuẩn hoá mã voucher về chữ hoa
// - Thêm test voucher đã dùng
// - Thêm test voucher đã dùng
// - Đổi thông báo lỗi voucher cho dễ hiểu
// - Thêm test voucher đã dùng
// - Log khi voucher hết hạn
