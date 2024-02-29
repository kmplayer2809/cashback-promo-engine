export interface Voucher {
  code: string;
  discount: number;
  expiresAt: Date;
  usedBy?: string;
}

export function isValid(v: Voucher, now: Date): boolean {
  return v.usedBy === undefined && now < v.expiresAt;
}
