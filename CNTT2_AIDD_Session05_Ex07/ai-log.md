# Nhật ký giao việc

## 1. Lời giao đã dùng

### Lần 1 — soạn `AGENTS.md`

~~~text
Inspect the existing starter-booking-app source files and requirements in this task. Draft and create starter-booking-app/AGENTS.md with no more than 15 nonblank lines. Each rule must be concrete and verifiable against future UI changes; derive project conventions from current screens/API, include the requested schedule screen domain requirements: uncancelled bookings only, sorted by date then start time, room with no bookings shows an empty message, read-only (no edit/cancel), visual/date/time conventions match current screens, and no unrelated feature expansion. Avoid rules that merely repeat obvious code already present, and don't modify app code. Report exact line count and contents.
~~~

- Kết quả: phiên soạn riêng mới đọc cấu trúc nhưng chưa trả nội dung; dựa trên code/API đã đọc, mình hoàn thiện `starter-booking-app/AGENTS.md` trong phiên này: 14 dòng (1 tiêu đề, 13 quy tắc).
- Kiểm tra: đếm dòng và đối chiếu từng quy tắc với màn hiện có, API, cùng yêu cầu; bảng đối chiếu ở mục 3.

### Lần 2 — hội thoại mới, dựng màn hình

~~~text
Read and follow starter-booking-app/AGENTS.md. Implement the requested new fourth screen, “Lịch theo phòng”, in this fresh chat.

Requirements: Add a clearly labeled navigation button to open the screen while preserving current Rooms, BookingForm, and MyBookings behavior. Use real GET /api/rooms and GET /api/bookings data only. Let the receptionist select one room; show that room's uncancelled bookings with who booked, booking title, date, and start/end times. Sort ascending by date, then start time. A room with no active bookings must show a clear empty-state message. Match existing date format (Vietnamese weekday, DD/MM) and 24-hour time, visual styles, spacing, and layout. The schedule screen is read-only: do not render edit/cancel/booking controls there. Show loading and API errors clearly; never use hardcoded/mock records. Keep scope tight and do not modify server or dependencies.

Run `npm run build`. Report the changed files, behavior, and build result. Do not commit.
~~~

- Kết quả: thêm màn Lịch theo phòng, giữ ba màn cũ; build thành công.
- Kiểm tra: thao tác trên web, đối chiếu API, kiểm thử trạng thái trống/lỗi và mở lại từng màn cũ.

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Lời giao thiếu một chi tiết về câu trạng thái trống; tên phòng có chữ “Phòng” làm câu ban đầu lặp từ.
- **Phát hiện bằng cách nào:** Chọn phòng kiểm thử không có lịch; giao diện hiện câu “Phòng Phòng kiểm thử trống chưa có lịch đặt nào.”
- **Đã xử lý và kiểm lại ra sao:** Sửa thành “Chưa có lịch đặt cho Phòng kiểm thử trống.”, kiểm tra lại trên web và chụp `evidence/schedule-empty-cancelled.png`. Phòng và lịch kiểm thử tạm đã được xóa khỏi DB sau khi kiểm.

## 3. Đối chiếu từng dòng `AGENTS.md`

| Dòng quy ước | Đạt? | Đã bấm/kiểm gì |
|---|---|---|
| Dùng API thật, không hard-code lịch mẫu | Đạt | Chọn Phòng Trúc và Phòng Mai; đối chiếu tên/người đặt với `GET /api/rooms` và `GET /api/bookings`. |
| Loading và lỗi API hiển thị rõ | Đạt | Tắt API rồi mở Lịch theo phòng; thấy thông báo lỗi, ảnh `evidence/schedule-api-error.png`. |
| Chỉ hiện lịch chưa hủy của phòng chọn | Đạt | Tạo rồi hủy lịch trên phòng kiểm thử; màn chỉ hiện trạng thái trống. |
| Xếp ngày rồi giờ tăng dần | Đạt | Thêm hai lịch kiểm thử cùng ngày theo thứ tự gửi ngược giờ; danh sách hiện 10:00 trước 11:00; đã dọn lịch kiểm thử. |
| Phòng trống hiện lời nhắn | Đạt | Chọn phòng kiểm thử không có lịch; thấy lời nhắn trống, ảnh `evidence/schedule-empty-cancelled.png`. |
| Màn lịch theo phòng chỉ đọc | Đạt | Mở từng phòng; chỉ có bộ chọn phòng, không có nút/sửa/hủy/đặt lịch. |
| Hiện người đặt, nội dung, ngày và giờ | Đạt | Chọn Phòng Trúc và Phòng Mai; kiểm tra nội dung thẻ trong trình duyệt và ảnh. |
| Ngày có thứ và định dạng DD/MM | Đạt | Thấy `Thứ Hai, 14/12` và `Thứ Ba, 15/12` trên thẻ lịch. |
| Giờ theo định dạng 24 giờ | Đạt | Thấy `13:30–14:30` và `14:00–15:30` trên thẻ lịch. |
| Dùng style chung, không inline | Đạt | So sánh giao diện với các màn cũ; kiểm tra component dùng lớp CSS có sẵn. |
| Input mới có nhãn đọc được | Đạt | Bộ chọn phòng hiện accessible name “Chọn phòng họp” trong cây giao diện. |
| Ba màn cũ giữ nguyên hoạt động | Đạt | Mở Phòng họp, Đặt phòng, Lịch của tôi; ảnh Phòng họp và Đặt phòng ở `evidence/existing-rooms.png` và `evidence/existing-booking-form.png`. |
| Không mở rộng phạm vi | Đạt | Kiểm tra màn mới chỉ thêm một mục điều hướng, bộ chọn phòng và danh sách chỉ đọc. |
