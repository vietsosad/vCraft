# Kịch bản Demo Vấn đáp – Phần Nghệ nhân (vCraft)

> Thời lượng: **5–7 phút** · Tài khoản demo (mật khẩu chung `Vcraft@2026`, hoặc bấm thanh demo trên cùng khi `DEMO_MODE=true`):
> - **Nghệ nhân đã duyệt:** `ongtu@vcraft.test` (Xưởng gốm Ông Tư) · `hungphat@vcraft.test`
> - **Nghệ nhân chờ duyệt:** `moidangky@vcraft.test` (dùng để chứng minh kiểm soát quyền đăng sản phẩm nháp)

---

## 1. Luồng demo trực tiếp (5 bước)

### Bước 1: Không gian Xưởng Đất Nung & Hồ sơ + Bản đồ (1 phút)
1. Đăng nhập tại `/login/artisan` bằng `ongtu@vcraft.test` → vào `/dashboard/artisan`.
2. Bật/tắt công tắc **Đang nhận khách tham quan** (`OpenToggle`): gọi `POST /api/me/open-status` không tải lại trang. Mở tab `/map` cho thấy ghim của xưởng đổi trạng thái ngay lập tức.
3. Mở `/dashboard/artisan/profile`: giới thiệu lịch sử gia đình, giờ mở cửa, dòng men sở trường và chọn tọa độ trên bản đồ (`LocationPicker`).
4. *(Chứng minh phân quyền)* Mở nhanh tài khoản `moidangky@vcraft.test`: thấy banner chờ BQL duyệt, sản phẩm tạo mới tự động ép về `Nháp` và không thể bật `Công khai ngay` (`403`).

### Bước 2: Sản phẩm & Pipeline Đa phương tiện (1 phút)
1. Vào `/dashboard/artisan/products`: thử tìm kiếm không dấu (`"binh"`), lọc theo dòng men và bấm nút **`Công khai ngay` / `Chuyển nháp`** tại chỗ qua `fetch` (`PATCH /api/me/products/[id]/publish`).
2. Vào `/dashboard/artisan/products/new`: kéo thả nhiều ảnh vào `ImageUploader` (`POST /api/upload`), chỉ ra thanh tiến trình XHR và dung lượng **trước → sau tối ưu WebP** (1200px, 480px, LQIP 16px) bởi `sharp`.

### Bước 3: Nhật ký sản xuất, Khóa bản ghi & Tem QR (2 phút)
1. Vào `/dashboard/artisan/batches/new`: mở lô mới, hệ thống tự sinh mã lô tuần tự (`Counter`) và mã QR (`qrcode`).
2. Trong chi tiết lô `/dashboard/artisan/batches/[code]` (`BatchManager`):
   - Dùng **Tiến độ 6 công đoạn chuẩn** để thêm mốc kèm ảnh minh chứng và nhiệt độ lò.
   - Gắn sản phẩm vào lô (hoặc bấm `+ Thêm sản phẩm gắn lô này`) để chứng minh **nhiều sản phẩm cùng lô dùng chung 1 mã QR**.
   - Bấm **Hoàn tất & khóa nhật ký**: xác nhận lô chuyển sang `COMPLETED` (`lockedAt`). Thử xóa mốc sẽ bị chặn với `409 BATCH_LOCKED`, chỉ thêm được **Ghi chú bổ sung** (`isAddendum`).
   - Mở `/dashboard/artisan/batches/[code]/labels`: chọn số lượng tem, xem bản xem trước khổ A4 và quét thử QR để mở Landing Page `/trace/[batchCode]` (có đồng hồ nhiệt lò).

### Bước 4: Cơ hội báo giá kín & Liên kết đơn sỉ trúng thầu (1.5 phút)
1. Vào `/dashboard/artisan/quotes`: lọc qua 4 tab (`Tất cả`, `Chờ chào giá`, `Đơn đang làm`, `Đã chào & lịch sử`), chỉ ra cảnh báo sắp hết hạn chào giá và đơn cần ghi mốc sản xuất đầu tiên.
2. Vào phòng báo giá `/dashboard/artisan/quotes/[code]`:
   - Gửi/sửa chào giá kín qua `BidForm` (kèm `version` để **khóa lạc quan** — nếu khách vừa chốt đơn, server trả `409` và UI tự đồng bộ lại qua `fetch`).
   - Với đơn đã trúng thầu (`BUYER_ACCEPTED` / `IN_PRODUCTION`), bấm thẳng vào thẻ lô để nhảy sang `/dashboard/artisan/batches/[code]`, ghi mốc đầu tiên để tự động chuyển đơn sang `IN_PRODUCTION`, hoặc bấm `+ Mở thêm lô cho đơn này`.

### Bước 5: Lịch trải nghiệm, Đánh giá, Thống kê & Mobile 360px (30 giây)
1. Lướt nhanh `/dashboard/artisan/bookings` (xác nhận lịch hẹn), `/reviews` (trả lời đánh giá) và `/stats` (biểu đồ quét QR 30 ngày + xuất CSV UTF-8 BOM).
2. Thu nhỏ trình duyệt về **360px** và chuyển **Dark Mode**: cho thấy thanh tab dưới đáy 56px thao tác một tay, nút `kiln-touch` và thẻ lô không cuộn ngang.

---

## 2. Câu hỏi vấn đáp thường gặp (Phần Nghệ nhân)

| Câu hỏi | Điểm trả lời chính & Vị trí code |
|---|---|
| **Làm sao đảm bảo nhật ký lô không bị sửa sau khi hoàn tất?** | `completeBatch` đặt `status = "COMPLETED"` và `lockedAt`. Mọi lệnh `DELETE` mốc kiểm tra `lockedAt` và trả `409 BATCH_LOCKED` (`src/lib/services/batch-service.ts`). Sau khóa chỉ cho phép thêm ghi chú bổ sung (`isAddendum = true`). |
| **Hai thiết bị cùng sửa chào giá hoặc nhật ký thì xử lý thế nào?** | Chào giá dùng `version` tăng dần (`updateMany` kèm điều kiện `version`), nhật ký dùng `updatedAt` có điều kiện (`src/lib/services/quotation-service.ts`, `batch-service.ts`). Lệch phiên bản trả `409 Conflict` và giao diện tự `fetch` lại dữ liệu mới. |
| **Chống hàng nhái trà trộn và chống IDOR như thế nào?** | Nghệ nhân mới đăng ký ở trạng thái `PENDING` bị ép sản phẩm về nháp và chặn chào giá (`requireArtisan({ verified: true })`). Mọi API `/api/me/*` đều lọc theo `artisanId` từ session server (`getOwnBatch`, `getOwnProduct`). |
| **Ảnh tải lên được tối ưu ra sao để danh sách không bị chậm?** | `POST /api/upload` (`src/lib/services/media-service.ts`) kiểm tra magic bytes, tự xoay EXIF, xóa metadata GPS, nén `sharp` ra 3 bản WebP: 1200px, thumb 480px và LQIP 16px mờ giữ chỗ. |
