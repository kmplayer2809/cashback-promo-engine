# cashback-promo-engine

Khuyến mãi của ví điện tử (TypeScript): cashback sau thanh toán, voucher, ngân sách chiến dịch.

Đây là một trong ba dịch vụ của cùng một đội ví (hư cấu):

| Repo | Vai trò |
| --- | --- |
| ewallet-ledger-service | sổ cái: giao dịch chỉ settled sau 30 phút, trước đó còn bị đảo được |
| partner-bank-adapter | kết nối ngân hàng Y, ngân hàng Z |
| **cashback-promo-engine** (repo này) | cashback, voucher, ngân sách khuyến mãi |

> **MoMory · đa repo (3/3): quyết định ở repo khác cảnh báo PR ở repo này.** Lịch sử repo (commit, PR, issue) là hư
> cấu. Tháng 8/2024 cashback trả sau 10 phút, 1.932 giao dịch bị ngân hàng đảo sau đó vẫn được thưởng (41,6 triệu
> đồng mất trắng). Đội sổ cái chốt **ADR-014 ở repo ewallet-ledger-service**: sổ cái settle sau 30 phút nên cashback
> phải chờ ít nhất 30 phút (`settle_delay_minutes: 30` trong `src/cashback/config.yaml` của repo này).
>
> Nạp cả ba repo vào **một** workspace MoMory rồi mở PR từ nhánh `demo/settle-delay-5` (`settle_delay_minutes`
> 30 → 5): MoMory nhắc ADR-014 của repo sổ cái, bản ghi lý do bị PR làm lỗi thời, và người nên hỏi ở cả đội khuyến
> mãi lẫn đội sổ cái. Chỉ nạp repo này thì MoMory vẫn nhắc PR đặt 30 phút và PR đòi 5 phút từng bị từ chối. MoMory
> chỉ cảnh báo, không duyệt hay chặn PR.

| Module | Nội dung |
| --- | --- |
| `src/cashback` | tính và trả cashback (`src/cashback/config.yaml`) |
| `src/voucher` | voucher giảm giá |
| `src/budget` | ngân sách chiến dịch theo ngày |
