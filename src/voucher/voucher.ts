export interface Voucher {
  code: string;
  discount: number;
  expiresAt: Date;
  usedBy?: string;
}

export function isValid(v: Voucher, now: Date): boolean {
  return v.usedBy === undefined && now < v.expiresAt;
}


// == ghi chú thay đổi ==
// - Chuẩn hoá mã voucher về chữ hoa
// - Chuẩn hoá mã voucher về chữ hoa
// - Log khi voucher hết hạn
// - Thêm test voucher đã dùng
// - Thêm test voucher đã dùng
// - Đổi thông báo lỗi voucher cho dễ hiểu
