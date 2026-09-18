# HỆ THỐNG KIỂM TRA KIẾN THỨC ITBA JUNIOR TRỰC TUYẾN

Trang web thi trắc nghiệm và đánh giá năng lực **Business Analyst (ITBA Junior)** chuẩn 3 cấp độ, được xây dựng dựa trên ngân hàng 60 câu hỏi chuyên sâu từ tài liệu `bo_cau_hoi_phong_van_itba_junior.md`.

---

## 🌟 TÍNH NĂNG NỔI BẬT

1. **Cấu trúc đề thi chuẩn hóa**:
   - Mỗi lượt thi gồm **20 câu hỏi**, mỗi câu 1 điểm (Thang điểm 20).
   - Tỷ lệ độ khó cố định: **10 câu Dễ (50%) + 5 câu Khá (25%) + 5 câu Khó (25%)**.
   - Các câu hỏi xuất hiện **hoàn toàn ngẫu nhiên** và **không sắp xếp theo thứ tự độ khó** (độ khó đan xen tự nhiên).
2. **Đăng nhập định danh thí sinh**:
   - Thí sinh nhập **Họ và tên** và **Mã lớp**.
3. **Bộ đếm thời gian nghiêm ngặt (Strict Timer)**:
   - Mỗi câu có thời gian làm bài **1 phút (60 giây)** đếm ngược.
   - Vòng tròn đồng hồ hiển thị trực quan và đổi màu cảnh báo (Xanh -> Vàng -> Đỏ rung nhịp đập khi còn dưới 10 giây).
   - **Tự động chuyển câu** ngay khi hết 60 giây cho dù thí sinh đã chọn hay chưa chọn đáp án.
4. **Tự động trả kết quả về Google Sheets**:
   - Tích hợp gửi dữ liệu tự động về Google Sheet thông qua Google Apps Script Webhook.
   - Lưu trữ tự động: Thời gian nộp, Họ tên, Mã lớp, Điểm số, Tỷ lệ đúng, Số câu đúng theo từng cấp độ, Chi tiết đáp án.
   - Sao lưu dữ liệu nội bộ (LocalStorage) và cho phép **xuất file kết quả CSV** trực tiếp về máy tính.
5. **Xem lại lời giải thích chi tiết**:
   - Sau khi hoàn thành bài thi, thí sinh được xem lại toàn bộ 20 câu hỏi kèm đáp án đã chọn, đáp án đúng và **phần giải thích nghiệp vụ chuyên sâu**.

---

## 🚀 CÁCH CHẠY VÀ SỬ DỤNG

### 1. Mở trang web trực tiếp:
Bạn chỉ cần mở trực tiếp file `index.html` bằng bất kỳ trình duyệt web nào (Chrome, Edge, Firefox, Safari...).

### 2. Thiết lập kết nối Google Sheet (Chỉ cần làm 1 lần):
1. Tạo một bảng tính Google Sheet mới trên Google Drive của bạn.
2. Trên Google Sheet, nhấn vào menu: **Tiện ích mở rộng (Extensions)** > **Apps Script**.
3. Xóa nội dung mặc định và dán toàn bộ đoạn mã trong file `google_apps_script_code.js` vào.
4. Nhấn **Lưu (Ctrl+S)**.
5. Nhấn **Triển khai (Deploy)** > **Tùy chọn triển khai mới (New deployment)**.
6. Chọn loại: **Ứng dụng web (Web app)**.
   - Thiết lập **Ai có quyền truy cập (Who has access)**: **Bất kỳ ai (Anyone)**.
7. Nhấn **Triển khai (Deploy)** và cấp quyền truy cập.
8. Sao chép **URL ứng dụng web** (có dạng `https://script.google.com/macros/s/.../exec`).
9. Trên trang web thi, nhấn nút **"Kết nối Google Sheet"** ở góc phải trên cùng và dán URL vào là xong!

---

## 📁 CẤU TRÚC MÃ NGUỒN

- `index.html`: Giao diện ứng dụng gồm màn hình Đăng nhập, Bài thi, Báo cáo kết quả và Modal cài đặt.
- `css/styles.css`: Hệ thống giao diện hiện đại phong cách EdTech với hiệu ứng chuyển động và responsive hoàn hảo.
- `js/questions.js`: Ngân hàng 60 câu hỏi phân loại chi tiết (Dễ / Khá / Khó) kèm thuật toán sinh đề ngẫu nhiên 20 câu.
- `js/app.js`: Logic đếm ngược 60 giây, tự động nhảy câu, tính điểm và hiển thị giải thích.
- `js/google-sheet-sync.js`: Module kết nối Webhook Google Sheets, sao lưu offline và xuất CSV.
- `google_apps_script_code.js`: Đoạn mã Google Apps Script mẫu để dán vào Google Sheet.
