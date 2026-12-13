# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Read and follow starter-booking-app/AGENTS.md and starter-booking-app/docs/handoff.md. Implement only task 1 from the handoff: add a live search input to the existing My Bookings screen, filtering the current user's bookings by booking.title without case sensitivity. If bookings exist but the search returns zero matches, show exactly "Không tìm thấy lịch phù hợp" per Chị Linh's chat-log requirement. Preserve the existing empty state when the user has no bookings, and preserve edit/cancel behavior and all other screens. Do not implement the daily room counts or booking screen title rename. Run npm run build and report changed files/result. Do not commit; I will package and commit only Ex10.` | Thêm ô tìm theo `title`, không phân biệt hoa/thường; hiển thị đúng câu của chị Linh khi không khớp; giữ trạng thái chưa có lịch. Build thành công. | Mở **Lịch của tôi**, gõ `dEmO` thấy `Demo cho khách`, gõ `zz-no-match` thấy đúng `Không tìm thấy lịch phù hợp`; thử mở rồi đóng đổi giờ và xác nhận hủy rồi giữ lịch. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Không thấy lệch phạm vi. Đã kiểm tra hai yêu cầu riêng của chị Linh vẫn được giữ: tìm không phân biệt hoa/thường và câu `Không tìm thấy lịch phù hợp`.
- Hai việc bộ đếm lịch theo ngày và đổi tiêu đề không được triển khai; chúng nằm riêng trong `docs/handoff.md`.
- Trạng thái khi người dùng chưa có lịch được giữ riêng với trạng thái tìm không ra: kiểm tra nhánh `bookings.length === 0` vẫn hiện lời nhắn cũ.
- Kiểm tra cuối: `npm run build`; hai ảnh tìm thấy/không tìm thấy nằm trong `evidence/`.
