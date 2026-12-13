# Handoff: tách ba việc trong chat-log của Nam

## Việc và quyết định đã chốt

| ID | Việc | Quyết định đã chốt từ log | Trạng thái |
|---|---|---|---|
| 1 | Tìm lịch trong **Lịch của tôi** | Tìm theo nội dung lịch (`title`); không phân biệt chữ hoa/thường; không có kết quả thì hiện đúng câu `Không tìm thấy lịch phù hợp`. Yêu cầu tìm không phân biệt hoa thường và câu trống của chị Linh vẫn có hiệu lực. | Đã kiểm tra trong hội thoại riêng; đóng gói và commit độc lập trong Ex10. |
| 2 | Đếm lịch theo ngày ở **Phòng họp** | Ngày có thể chọn; không đếm lịch đã hủy; mặc định `14/12/2026` theo chị Linh. Số đếm theo từng phòng. | Chưa làm; giữ riêng cho hội thoại/commit sau. |
| 3 | Đổi tiêu đề màn **Đặt phòng** | Đổi tiêu đề màn (heading) thành `Đặt phòng mới`; tên nút điều hướng `Đặt phòng` giữ nguyên vì log chỉ yêu cầu đổi tiêu đề. | Chưa làm; giữ riêng cho hội thoại/commit sau. |

## So sánh cách tổ chức hội thoại

| Cách | Dễ kiểm | Dễ bỏ một việc | Số lần giải thích lại | Nguy cơ lẫn việc |
|---|---|---|---|---|
| A. Một hội thoại riêng cho mỗi việc, mỗi hội thoại chỉ có một mục tiêu và một commit | Cao: lời giao, thay đổi và kiểm thử đều cùng phạm vi | Cao: có thể dừng một việc mà không ảnh hưởng hai việc kia | Cao hơn: cần cung cấp bối cảnh chung ở từng hội thoại | Thấp |
| B. Một hội thoại điều phối cả ba việc theo thứ tự, yêu cầu checkpoint và commit sau từng việc | Trung bình: phải tách diff/test theo checkpoint | Thấp: bỏ giữa chừng có thể để lại trạng thái phụ thuộc vào bước trước | Thấp: bối cảnh chung chỉ nói một lần | Cao hơn: yêu cầu “làm tiếp” dễ bị nhập nhằng và thay đổi có thể chồng lên nhau |

## Cách chọn

Chọn **A — một hội thoại cho mỗi việc**. Đây là cách khớp nhất với yêu cầu kiểm tra và commit độc lập, đồng thời giảm nguy cơ hiểu nhầm “làm tiếp”. Mỗi lời giao dưới đây tự chứa quyết định của chị Linh liên quan đến việc đó. Chỉ việc 1 được triển khai ở Ex10 này; không gộp việc 2 hoặc 3 vào cùng commit.

## Lời giao đề xuất cho từng hội thoại

### Việc 1 — tìm theo nội dung lịch

> Trong `starter-booking-app`, chỉ thêm ô tìm theo nội dung (`booking.title`) ở màn **Lịch của tôi**. Tìm ngay khi gõ và không phân biệt chữ hoa/thường. Khi danh sách lịch của người dùng có dữ liệu nhưng truy vấn không khớp lịch nào, hiện đúng câu `Không tìm thấy lịch phù hợp` theo yêu cầu của chị Linh. Giữ nguyên trạng thái hiện tại khi người dùng chưa có lịch, các chức năng đổi giờ/hủy lịch và ba màn còn lại. Không làm hai việc khác trong `ex10/docs/chat-log.md`. Chạy build, mở web thử từ khóa khớp khác hoa/thường và từ khóa không khớp, chụp ảnh hai trạng thái; chỉ commit phần tìm kiếm cùng bằng chứng/nhật ký của Ex10.

### Việc 2 — đếm lịch theo phòng/ngày

> Trong `starter-booking-app`, chỉ bổ sung bộ chọn ngày cho màn **Phòng họp** và hiển thị số lịch của ngày đã chọn trên từng phòng. Ngày mặc định là `2026-12-14` (14/12/2026), theo yêu cầu của chị Linh. Chỉ đếm lịch chưa hủy; dùng dữ liệu/API thật và giữ nguyên các màn khác. Kiểm tra ít nhất hai ngày và một trường hợp có lịch đã hủy để xác nhận không bị đếm. Không đổi tiêu đề màn Đặt phòng và không thêm ô tìm. Chụp ảnh, ghi kiểm thử vào nhật ký và tạo commit độc lập cho việc này.

### Việc 3 — đổi tiêu đề đặt phòng

> Trong `starter-booking-app`, chỉ đổi heading của màn **Đặt phòng** thành `Đặt phòng mới`. Giữ nguyên nhãn nút điều hướng `Đặt phòng`, nội dung form, luồng đặt phòng và các màn còn lại. Kiểm tra heading sau khi mở màn Đặt phòng, mở lại ba màn khác để xác nhận không bị ảnh hưởng, chụp ảnh và tạo commit độc lập. Không thêm tìm kiếm hoặc bộ đếm lịch.

## Điểm bàn giao

- Việc 1 là việc duy nhất đã chọn để làm trong Ex10; hai việc còn lại chưa được triển khai.
- Việc 2 và 3 không phụ thuộc vào việc 1; có thể mở hai hội thoại mới riêng khi tiếp tục.
- Trước mỗi việc sau, kiểm tra trạng thái Git và chỉ đưa vào commit đúng thư mục/phần việc tương ứng.
