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
