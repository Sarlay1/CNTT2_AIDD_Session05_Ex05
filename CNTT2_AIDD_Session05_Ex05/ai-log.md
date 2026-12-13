# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit.` | Lời giao quá ngắn; màn hình cũ hard-code sáu phòng theo mockup. | So sánh giao diện cũ với `GET /api/rooms`: API chỉ có Phòng Sen, Phòng Trúc, Phòng Mai. |
| 2 | Xem lời giao mới bên dưới. | Đã sửa thành danh sách phòng lấy từ API và form đặt phòng; bỏ các thành phần ngoài phạm vi. Build thành công. | Mở web, đối chiếu danh sách với `evidence/GET-api-rooms.json`, bấm đặt từng phòng, gửi form và đối chiếu kết quả `GET /api/bookings` ở `evidence/GET-api-bookings.json`. |

### Lời giao mới (chép nguyên văn)

~~~markdown
# Lời giao: danh sách phòng họp và đặt phòng

## Màn hình và tài liệu tham chiếu

Chỉ xây dựng trải nghiệm danh sách phòng họp và luồng đặt phòng. `docs/design/` chỉ dùng để tham khảo trực quan về cách trình bày; đây không phải backlog sản phẩm và không phải nguồn dữ liệu.

## Phạm vi cần dựng và không dựng

- Hiển thị danh sách phòng họp, mỗi phòng có tên, sức chứa và nút **Đặt phòng**.
- Nút **Đặt phòng** trên một thẻ mở form đặt phòng và chọn sẵn chính xác phòng của thẻ đó.
- Form chỉ có các thông tin cần thiết để gửi yêu cầu đặt phòng: phòng, người đặt, nội dung, ngày, giờ bắt đầu và giờ kết thúc.
- Không dựng My Bookings, điều hướng ngoài luồng danh sách → đặt phòng, lịch hôm nay, số liệu thống kê, trạng thái phòng, ảnh phòng, hồ sơ người dùng, dashboard, hoặc bất kỳ nội dung/controls/feature nào khác chỉ xuất hiện trong mockup.
- Khi API không tải được hoặc trả lỗi, hiển thị lỗi rõ ràng; không thay bằng dữ liệu mockup hay dữ liệu mặc định giả.

## Nguồn dữ liệu

API hiện có là chuẩn về phòng và dữ liệu. Tải phòng từ `GET /api/rooms`; dùng đúng các trường `id`, `name`, `capacity`. Seed hiện tại gồm Phòng Sen, Phòng Trúc và Phòng Mai. Gửi đặt phòng tới `POST /api/bookings` với `roomId`, `owner`, `title`, `date`, `startTime` và `endTime`.

## Quy tắc khi tài liệu mâu thuẫn

Nếu mockup hoặc tài liệu tham khảo mâu thuẫn với lời giao này hay API, ưu tiên lời giao và API. `docs/design/` chỉ giúp tham khảo trực quan, không được dùng tên, số liệu, ảnh hay nội dung mockup làm dữ liệu hoặc mở rộng phạm vi. API là chuẩn duy nhất cho danh sách phòng và các dữ liệu liên quan.
~~~

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Lời giao cũ khiến dữ liệu mẫu trong mockup lọt vào giao diện: ví dụ Phòng Họp Sao Mai và Phòng Điều Hành cùng các phòng khác. Các ID phòng trong danh sách giả không khớp danh sách API thật.
- **Phát hiện bằng cách nào:** Gọi `GET /api/rooms` và so với màn hình cũ. API trả về Phòng Sen (ID 1, sức chứa 6), Phòng Trúc (ID 2, sức chứa 10), Phòng Mai (ID 3, sức chứa 20); ảnh danh sách mới ở `evidence/rooms.png`.
- **Đã xử lý và kiểm lại ra sao:** Viết lại lời giao có đủ màn/tài liệu, phạm vi và phần không dựng, nguồn dữ liệu, quy tắc ưu tiên khi mâu thuẫn. Danh sách mới chỉ lấy từ API. Đã bấm và gửi đặt phòng từng phòng; form chọn sẵn đúng Phòng Sen, Phòng Trúc hoặc Phòng Mai và API ghi đúng room ID. Xem ảnh trong `evidence/booking-sen.png`, `evidence/booking-truc.png`, `evidence/booking-mai.png` và dữ liệu API trong `evidence/GET-api-bookings.json`. Khi tắt API, giao diện báo lỗi thay vì hiển thị dữ liệu giả; khởi động lại API thì danh sách tải lại đúng. `npm run build` thành công.

