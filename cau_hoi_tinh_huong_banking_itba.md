# BỘ CÂU HỎI TÌNH HUỐNG THỰC TẾ CHUYÊN SÂU DOMAIN BANKING DÀNH CHO ITBA JUNIOR
*(Biên soạn chi tiết theo 3 Cấp độ: 10 Dễ – 10 Khá – 10 Khó)*

---

## MỤC LỤC
1. **CẤP ĐỘ DỄ (CÂU B1 - B10):** Nền tảng nghiệp vụ ngân hàng số, luồng giao dịch cơ bản, kiểm tra hợp lệ dữ liệu và tiêu chí nghiệm thu.
2. **CẤP ĐỘ KHÁ (CÂU B11 - B20):** Kiến trúc bảo mật ngân hàng, tích hợp liên hệ thống, xử lý ngoại lệ giao dịch phân tán và tuân thủ quy định pháp lý.
3. **CẤP ĐỘ KHÓ (CÂU B21 - B30):** Tính toàn vẹn giao dịch tài chính ACID, bài toán Core Banking EOD/SOD, phòng chống rửa tiền AML, chuẩn quốc tế ISO 20022/Open Banking và khôi phục sau thảm họa Disaster Recovery.

---

# CẤP ĐỘ DỄ: CÂU B1 - B10

### TÌNH HUỐNG B1: Phân biệt và Thiết kế Luồng Chuyển tiền Nội bộ vs Chuyển tiền Liên ngân hàng 247 (NAPAS)
- **Bối cảnh tình huống:**  
  Bạn được giao đặc tả màn hình "Chuyển tiền" trên ứng dụng Mobile Banking thế hệ mới. Hệ thống cần tự động phân biệt khi người dùng nhập số tài khoản đích: nếu là tài khoản cùng ngân hàng thì thực hiện Chuyển tiền nội bộ (Internal Transfer), nếu là ngân hàng khác thì chuyển qua NAPAS 247.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về hệ thống thanh toán ngân hàng (Nội bộ vs NAPAS 247).
  - Khả năng thiết kế trải nghiệm người dùng (UX) thông minh, giảm thao tác nhập liệu.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Bắt người dùng phải tự chọn thủ công loại hình "Chuyển nội bộ" hay "Chuyển liên ngân hàng" ngay từ đầu; không có cơ chế tra cứu tên người thụ hưởng trước khi chuyển.  
  - *Đạt yêu cầu:* Phân biệt được cơ chế: Nội bộ chỉ cần Số tài khoản; Liên ngân hàng cần chọn thêm Ngân hàng thụ hưởng. Có luồng gọi API tra cứu tên người nhận tự động (Inquiry Recipient Name).  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế luồng tương tác thông minh:**
       - Cho phép người dùng chọn "Ngân hàng thụ hưởng" từ danh sách có tìm kiếm nhanh / logo nhận diện (mặc định đặt chính ngân hàng phát hành app lên đầu danh sách).
       - Khi người dùng nhập đủ số tài khoản đích (hoặc paste từ clipboard) và rời khỏi ô nhập liệu (`onBlur` hoặc tự động sau 0.5s dừng gõ): Hệ thống kích hoạt API truy vấn tên chủ tài khoản (`GET /api/v1/transfers/recipient-inquiry`).
       - Nếu cùng ngân hàng: Query trực tiếp từ Core Banking (trả về tên không dấu in hoa ngay lập tức).
       - Nếu khác ngân hàng: Gửi yêu cầu qua cổng NAPAS 247 để truy vấn ngân hàng thụ hưởng. Tên trả về được hiển thị dưới dạng Read-only và có nhãn xanh xác nhận để người dùng kiểm tra đối chiếu.
    2. **Xử lý ngoại lệ:** Nếu số tài khoản không tồn tại hoặc ngân hàng thụ hưởng đang bảo trì kết nối NAPAS -> Hiển thị cảnh báo rõ ràng: "Không tìm thấy thông tin tài khoản thụ hưởng. Vui lòng kiểm tra lại ngân hàng hoặc số tài khoản." Nút "Tiếp tục" bị vô hiệu hóa (disabled).

---

### TÌNH HUỐNG B2: Quy tắc nghiệp vụ cho tính năng Tất toán Sổ tiết kiệm Online trước hạn
- **Bối cảnh tình huống:**  
  Khách hàng mở sổ tiết kiệm trực tuyến kỳ hạn 12 tháng với lãi suất 6.5%/năm trên Mobile Banking. Sau 4 tháng, khách hàng có việc gấp và bấm "Tất toán sổ tiết kiệm".
- **Mục tiêu đánh giá:**  
  - Hiểu biết về quy định ngân hàng liên quan đến tiền gửi tiết kiệm (Thông tư 04/2022/TT-NHNN về rút tiền gửi trước hạn).
  - Khả năng viết Business Rules và thiết kế thông báo cảnh báo tài chính để bảo vệ quyền lợi người dùng.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Cho phép tất toán ngay mà không thông báo về lãi suất thực nhận; tính sai lãi suất (vẫn giữ nguyên lãi suất kỳ hạn ban đầu).  
  - *Đạt yêu cầu:* Nhận biết được khi rút trước hạn thì toàn bộ tiền gửi sẽ bị áp dụng mức Lãi suất không kỳ hạn (thường rất thấp, khoảng 0.1% - 0.5%/năm); có popup xác nhận.  
  - *Xuất sắc (Model Answer):*
    1. **Business Rules theo quy chuẩn NHNN:**
       - Áp dụng mức lãi suất tiền gửi không kỳ hạn thấp nhất của ngân hàng tại thời điểm rút vốn.
       - Công thức tính lãi trước hạn: `Tiền lãi = Số tiền gửi x Lãi suất không kỳ hạn (%/năm) x Số ngày thực gửi / 365`.
       - Toàn bộ số tiền gốc và lãi không kỳ hạn được chuyển ngay lập tức vào Tài khoản thanh toán (Current Account) mặc định của khách hàng.
    2. **Thiết kế màn hình cảnh báo (Warning Confirmation Dialog):**
       - Bảng so sánh trực quan:
         + Số tiền lãi nếu tiếp tục giữ đến ngày đáo hạn (còn 8 tháng nữa): ví dụ 6.500.000 VNĐ.
         + Số tiền lãi thực nhận nếu rút ngay bây giờ (lãi không kỳ hạn 0.2%): ví dụ 66.000 VNĐ.
         + Số tiền lãi bị mất (Thiệt hại cơ hội): 6.434.000 VNĐ.
       - Nút thao tác: "Tôi vẫn muốn tất toán" (màu xám/viền cam) và "Giữ lại sổ tiết kiệm" (nút chính nổi bật). Yêu cầu nhập mã PIN/Smart OTP để xác nhận giao dịch.

---

### TÌNH HUỐNG B3: Kiểm soát phân tầng Hạn mức giao dịch (Transaction Limit per Tier)
- **Bối cảnh tình huống:**  
  Ngân hàng áp dụng chính sách phân tầng tài khoản sau khi mở qua eKYC:
  - **Tầng 1 (Tài khoản mở qua eKYC chưa xác thực tại quầy):** Hạn mức tối đa 20 triệu VNĐ/lần, tối đa 100 triệu VNĐ/ngày (theo Thông tư 16/2020/TT-NHNN).
  - **Tầng 2 (Tài khoản đã nâng cấp định danh Full-KYC tại quầy):** Hạn mức lên tới 500 triệu VNĐ/lần, 3 tỷ VNĐ/ngày.  
  Bạn hãy đặc tả logic kiểm tra hạn mức khi người dùng bấm xác nhận chuyển tiền.
- **Mục tiêu đánh giá:**  
  - Khả năng viết logic điều kiện ràng buộc (Business Constraints).
  - Tư duy tuân thủ pháp lý ngân hàng số.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chỉ kiểm tra xem số dư tài khoản có đủ tiền không mà bỏ qua việc kiểm tra hạn mức ngày và phân tầng tài khoản.  
  - *Đạt yêu cầu:* Kiểm tra được số tiền chuyển có vượt hạn mức lần và tổng hạn mức ngày đã sử dụng hay không.  
  - *Xuất sắc (Model Answer):*
    1. **Quy tắc kiểm tra 4 bước (Validation Pipeline):**
       - *Bước 1 - Kiểm tra số tiền chuyển tối thiểu:* `Amount >= 10.000 VNĐ`.
       - *Bước 2 - Kiểm tra hạn mức từng lần (Per Transaction Limit):* `Amount <= Max_Limit_Per_Txn(User_Tier)`. Nếu vượt -> Báo lỗi: "Số tiền chuyển vượt quá hạn mức tối đa cho phép trên mỗi giao dịch ({Max_Limit} VNĐ)."
       - *Bước 3 - Kiểm tra hạn mức lũy kế trong ngày (Daily Limit):*  
         Truy vấn tổng tiền đã giao dịch thành công từ 00:00:00 ngày hôm nay: `Today_Spent = SUM(Transaction_Amount)`.  
         Nếu `Today_Spent + Amount > Max_Daily_Limit(User_Tier)` -> Báo lỗi: "Giao dịch không thành công. Quý khách đã sử dụng {Today_Spent} VNĐ, hạn mức còn lại trong ngày là {Remaining} VNĐ."
       - *Bước 4 - Gợi ý hành động chuyển đổi (Call-to-Action):* Nếu là tài khoản Tầng 1 (eKYC), giao diện hiển thị thêm nút "Nâng hạn mức ngay": hướng dẫn khách hàng mang CCCD ra điểm giao dịch gần nhất hoặc thực hiện Video KYC để nâng cấp lên Tầng 2.

---

### TÌNH HUỐNG B4: Đặc tả Logic hiển thị Biến động số dư & Xuất Sao kê trực tuyến
- **Bối cảnh tình huống:**  
  Người dùng muốn tra cứu lịch sử giao dịch trong mục "Quản lý biến động số dư" trên Mobile Banking và có nhu cầu xuất file Sao kê tài khoản (Account Statement) định dạng PDF có dấu mộc điện tử để bổ sung hồ sơ xin visa du lịch.
- **Mục tiêu đánh giá:**  
  - Thiết kế màn hình dữ liệu lớn (Big Data / Pagination) và xuất báo cáo tài chính.
  - Xử lý các quy chuẩn hiển thị số liệu tiền tệ, ngày giờ và tính bảo mật.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Cho tải tất cả dữ liệu lịch sử nhiều năm cùng lúc gây treo app; không có bộ lọc thời gian; file PDF không có mã xác thực.  
  - *Đạt yêu cầu:* Thiết kế phân trang (Cursor-based infinite scroll hoặc trang 20 dòng); có bộ lọc ngày (Tuần này, Tháng này, Tùy chọn tối đa 3 hoặc 6 tháng).  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế hiển thị & Phân trang:**
       - Mỗi bản ghi hiển thị: Biểu tượng loại giao dịch (Tiền vào: `+` xanh lá cây, Tiền ra: `-` màu đen/đỏ), Số tiền formatted (ví dụ: `+ 2,500,000 VND`), Thời gian (`HH:mm - dd/MM/yyyy`), Nội dung giao dịch (chữ mờ/cắt ngắn nếu quá 50 ký tự), Số dư khả dụng sau giao dịch.
       - Tải dữ liệu bất đồng bộ theo cơ chế Cursor-based Pagination (20 giao dịch/lần cuộn) để tối ưu thời gian phản hồi API < 1s.
    2. **Đặc tả tính năng Xuất sao kê PDF:**
       - Bộ lọc bắt buộc: Cho phép chọn khoảng thời gian tùy chỉnh tối đa 180 ngày/lần xuất.
       - Cấu trúc file PDF chuẩn ngân hàng: Tiêu đề ngân hàng, Tên chủ tài khoản, Số tài khoản, Số dư đầu kỳ, Số dư cuối kỳ, Bảng kê chi tiết từng dòng, Chữ ký số và Con dấu mộc điện tử của Ngân hàng kèm mã QR xác thực tính toàn vẹn (Verify QR code dẫn tới link portal ngân hàng để kiểm tra tính hợp lệ của file).
       - Bảo mật: File PDF được đặt mật khẩu mở file mặc định là 6 số cuối CCCD hoặc ngày tháng năm sinh của chủ tài khoản.

---

### TÌNH HUỐNG B5: Viết Acceptance Criteria cho chính sách Biểu phí chuyển tiền có điều kiện
- **Bối cảnh tình huống:**  
  Ngân hàng ban hành chính sách biểu phí chuyển tiền liên ngân hàng mới:
  - Phí chuẩn: 5.500 VNĐ/giao dịch (đã gồm VAT).
  - Miễn phí (0 VNĐ) nếu: Tài khoản duy trì số dư bình quân tháng trước đó đạt từ 2.000.000 VNĐ trở lên HOẶC người dùng thuộc nhóm hội viên VIP.
- **Mục tiêu đánh giá:**  
  - Kỹ năng viết Acceptance Criteria chi tiết, rõ ràng theo chuẩn Gherkin BDD.
  - Khả năng bao quát các trường hợp biên và điều kiện logic kết hợp (`AND`, `OR`).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Viết chung chung "khách hàng đủ điều kiện thì miễn phí"; không chỉ ra được bối cảnh tính số dư bình quân.  
  - *Đạt yêu cầu:* Viết được các kịch bản kiểm tra điều kiện phí 0 đồng và phí 5.500 đồng.  
  - *Xuất sắc (Model Answer):*
    - **Scenario 1: Miễn phí do số dư bình quân đạt chuẩn**
      - `Given` Khách hàng không phải là hội viên VIP
      - `And` Số dư bình quân tài khoản thanh toán của tháng trước đạt 2.500.000 VNĐ (>= 2.000.000 VNĐ)
      - `When` Khách hàng thực hiện lệnh chuyển khoản liên ngân hàng 1.000.000 VNĐ
      - `Then` Màn hình xác nhận hiển thị trường "Phí giao dịch: 0 VND (Miễn phí)"
      - `And` Số tiền thực trừ từ tài khoản là chính xác 1.000.000 VNĐ.
    - **Scenario 2: Miễn phí do là hội viên VIP (bất kể số dư)**
      - `Given` Khách hàng là hội viên VIP
      - `And` Số dư bình quân tài khoản tháng trước là 500.000 VNĐ (< 2.000.000 VNĐ)
      - `When` Khách hàng thực hiện lệnh chuyển khoản liên ngân hàng
      - `Then` Màn hình xác nhận hiển thị "Phí giao dịch: 0 VND (Ưu đãi VIP)".
    - **Scenario 3: Thu phí chuẩn do không đạt điều kiện**
      - `Given` Khách hàng thường (Standard) và Số dư bình quân tháng trước là 1.200.000 VNĐ (< 2.000.000 VNĐ)
      - `When` Khách hàng thực hiện lệnh chuyển khoản liên ngân hàng
      - `Then` Màn hình xác nhận hiển thị: "Số tiền chuyển: 1.000.000 VND | Phí giao dịch: 5.500 VND | Tổng thanh toán: 1.005.500 VND".

---

### TÌNH HUỐNG B6: Chuyển đổi Thông báo biến động số dư từ SMS Banking sang App OTT
- **Bối cảnh tình huống:**  
  Chi phí gửi tin nhắn viễn thông SMS rất tốn kém (hàng tỷ đồng mỗi tháng). Ngân hàng muốn khuyến khích khách hàng hủy dịch vụ SMS Banking (phí 11.000 VNĐ/tháng) để chuyển hoàn toàn sang nhận thông báo biến động số dư miễn phí qua OTT Notification trên Mobile Banking.
- **Mục tiêu đánh giá:**  
  - Kỹ năng phân tích quy trình vận hành dịch vụ (Service Migration).
  - Xử lý các rủi ro liên quan đến kênh liên lạc và bảo mật ngân hàng.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Tự động cắt dịch vụ SMS của khách hàng mà không hỏi ý kiến; không tính đến trường hợp khách hàng không có mạng internet.  
  - *Đạt yêu cầu:* Thiết kế nút Bật/Tắt nhận biến động số dư qua App; có màn hình giải thích lợi ích tiết kiệm chi phí.  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế luồng trải nghiệm khách hàng:**
       - Hiển thị pop-up thông minh (In-app Banner): *"Tiết kiệm 132.000đ/năm - Chuyển sang nhận biến động số dư miễn phí, tức thì trên ứng dụng"*.
       - Khách hàng bấm "Đồng ý chuyển đổi": Hệ thống hiển thị tóm tắt: Hủy SMS Banking (dừng trừ phí hàng tháng) -> Kích hoạt OTT Notification tức thời.
       - Xác thực bằng Smart OTP để đảm bảo chính chủ yêu cầu hủy SMS.
    2. **Quy tắc kỹ thuật và Dự phòng:**
       - *Fallback Mechanism:* Nếu thông báo OTT đẩy qua Apple APNs/Google FCM không thành công sau 3 phút do người dùng offline, các biến động số dư có giá trị lớn (ví dụ: trừ tiền > 5.000.000 VNĐ) sẽ được kích hoạt gửi SMS khẩn cấp tự động để đảm bảo an toàn tài khoản.
       - *Lưu ý quan trọng:* Tin nhắn chứa mã OTP xác thực đăng nhập/giao dịch không bị ảnh hưởng bởi tính năng này (vẫn gửi theo kênh OTP đã đăng ký).

---

### TÌNH HUỐNG B7: Đặc tả luồng xử lý Thanh toán Quét mã VietQR
- **Bối cảnh tình huống:**  
  Bạn cần xây dựng tài liệu đặc tả tính năng "Quét mã VietQR" trên ứng dụng ngân hàng. Trong thực tế, chuẩn VietQR bao gồm 2 loại: **QR tĩnh** (dán tại quầy quán ăn nhỏ) và **QR động** (hiển thị trên màn hình máy POS/website thương mại điện tử).
- **Mục tiêu đánh giá:**  
  - Hiểu biết về chuẩn EMVCo và VietQR.
  - Phân tích rẽ nhánh nghiệp vụ dựa trên dữ liệu payload của mã QR.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Nghĩ rằng QR nào cũng giống nhau; không phân biệt được trường hợp số tiền được fix cứng hay do người dùng tự nhập.  
  - *Đạt yêu cầu:* Phân biệt được QR tĩnh không có số tiền/nội dung, còn QR động có kèm số tiền và mã hóa đơn.  
  - *Xuất sắc (Model Answer):*
    1. **Quy trình phân tích chuỗi dữ liệu (Payload Parsing):**
       - Ứng dụng quét mã QR và giải mã chuỗi chuẩn EMVCo (Tag-Length-Value):
         + Tag 00: Format Indicator
         + Tag 38: Thông tin ngân hàng thụ hưởng (Mã BIN ngân hàng + Số tài khoản)
         + Tag 54: Transaction Amount (Số tiền)
         + Tag 62: Additional Data (Nội dung chuyển tiền / Mã đơn hàng)
    2. **Xử lý rẽ nhánh trên giao diện:**
       - *Kịch bản 1 - QR Tĩnh (Tag 54 không có hoặc rỗng):* Màn hình chuyển khoản hiển thị tự động Tên ngân hàng & Tên người nhận (Read-only); Ô "Số tiền" và "Nội dung" để trống cho phép người dùng tự gõ vào.
       - *Kịch bản 2 - QR Động (Tag 54 có giá trị cụ thể, ví dụ 150.000 VNĐ):* Ô "Số tiền" tự động điền 150.000 VNĐ và bị khóa (Disabled) không cho sửa để tránh người mua sửa tiền gian lận; Ô "Nội dung" hiển thị mã đơn hàng (Read-only).
       - *Kiểm tra an toàn:* Nếu mã QR không đúng chuẩn VietQR hoặc chứa đường link URL độc hại -> Ứng dụng từ chối xử lý và báo: "Mã QR không hợp lệ trong hệ thống thanh toán ngân hàng".

---

### TÌNH HUỐNG B8: Quy tắc kiểm tra tính hợp lệ khi Đổi mã PIN thẻ ATM qua ứng dụng
- **Bối cảnh tình huống:**  
  Tính năng "Đổi mã PIN thẻ ghi nợ/thẻ tín dụng online" giúp khách hàng không cần phải ra cây ATM để đổi mã PIN lần đầu hoặc cấp lại mã PIN bị quên. Hãy đặc tả các quy tắc kiểm tra (Validation Rules) đối với mã PIN mới (gồm 6 chữ số).
- **Mục tiêu đánh giá:**  
  - Tư duy bảo mật thông tin thẻ (Card Security Standards).
  - Khả năng xây dựng các ràng buộc dữ liệu phía Client và Server.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chỉ kiểm tra mã PIN mới đủ 6 số và 2 lần nhập trùng nhau, bỏ qua kiểm tra độ yếu của mật khẩu.  
  - *Đạt yêu cầu:* Nêu được quy tắc chống đặt số liên tiếp (123456) hoặc số trùng lặp (111111).  
  - *Xuất sắc (Model Answer):*
    - **Bộ quy tắc ràng buộc (PIN Validation Rules):**
      1. *Độ dài & Định dạng:* Chính xác 6 ký tự số (`^[0-9]{6}$`). Bàn phím số tự xáo trộn vị trí (Scrambled Pinpad) khi gõ trên màn hình app để chống nhìn trộm/quay lén màn hình.
      2. *Quy tắc chống chuỗi lặp:* Không được là các số giống hệt nhau (ví dụ: `000000`, `111111`,..., `999999`).
      3. *Quy tắc chống chuỗi tăng/giảm tuần tự:* Không được chứa chuỗi tăng liên tiếp (`123456`, `234567`) hoặc giảm liên tiếp (`654321`, `987654`).
      4. *Quy tắc chống thông tin cá nhân:* Không được trùng với Ngày/Tháng/Năm sinh của chủ thẻ (đối chiếu dữ liệu hồ sơ cá nhân) hoặc 6 số cuối của số CCCD/CMND.
      5. *Quy tắc chống trùng lặp lịch sử:* Không được trùng với mã PIN hiện tại đang sử dụng.
      6. *Xác thực bước 2:* Bắt buộc nhập lại mã PIN mới lần thứ 2 để xác nhận và ký xác thực bằng Smart OTP của chính chủ thiết bị.

---

### TÌNH HUỐNG B9: Đặc tả Use Case Khóa thẻ ATM / Thẻ tín dụng khẩn cấp
- **Bối cảnh tình huống:**  
  Khách hàng phát hiện bị rơi mất ví hoặc nghi ngờ thông tin thẻ tín dụng quốc tế của mình bị lộ trên trang web mua sắm nước ngoài. Khách hàng truy cập Mobile Banking để bấm nút "Khóa thẻ khẩn cấp".
- **Mục tiêu đánh giá:**  
  - Khả năng viết Use Case Specification cho tác vụ có tính chất khẩn cấp và rủi ro cao.
  - Hiểu biết về tương tác thời gian thực giữa Digital Banking và Hệ thống Quản lý Thẻ (Card Management System - CMS / Way4 / SmartVista).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Mô tả khóa thẻ như một bản ghi cơ sở dữ liệu bình thường, không tính đến các giao dịch offline hoặc giao dịch đang giữ chỗ.  
  - *Đạt yêu cầu:* Mô tả được luồng chọn thẻ, xác nhận lý do khóa, hiển thị trạng thái thẻ chuyển sang "Locked/Inactive".  
  - *Xuất sắc (Model Answer):*
    1. **Use Case: Khóa thẻ tức thời (Instant Card Lock):**
       - *Actor:* Chủ thẻ đã đăng nhập thành công.
       - *Precondition:* Thẻ đang ở trạng thái `ACTIVE`.
       - *Main Flow:*
         1. Người dùng vào menu "Quản lý thẻ", chọn thẻ cần thao tác, bấm gạt nút chuyển trạng thái sang "Khóa thẻ".
         2. Hệ thống hiển thị popup hỏi lý do (Rơi/Mất thẻ, Nghi ngờ lộ thông tin, Tạm thời không có nhu cầu sử dụng) kèm lưu ý: "Mọi giao dịch quẹt POS, rút ATM và thanh toán trực tuyến sẽ bị từ chối ngay lập tức".
         3. Người dùng bấm "Xác nhận khóa" (không bắt buộc nhập OTP phức tạp để đảm bảo tốc độ khóa thẻ trong tình huống khẩn cấp - Security vs Usability trade-off).
         4. Digital Banking gửi API đồng bộ thời gian thực sang Core Thẻ (CMS): Cập nhật trạng thái thẻ sang `CLIENT_BLOCKED`.
         5. Hệ thống gửi thông báo đẩy (Push notification) và tin nhắn SMS xác nhận thẻ đã được khóa an toàn kèm số Hotline hỗ trợ 24/7.
    2. **Xử lý ngoại lệ:** Nếu kết nối giữa Mobile Banking và CMS bị timeout: Hệ thống lập tức ghi nhận trạng thái khóa tạm trên kênh Digital và tự động gửi thông báo cho đội trực vận hành NOC/Card Ops can thiệp thủ công trong vòng tối đa 60 giây.

---

### TÌNH HUỐNG B10: Tối ưu trải nghiệm Onboarding và Bắt lỗi ảnh chụp CCCD trong quy trình eKYC
- **Bối cảnh tình huống:**  
  Trong quy trình mở tài khoản eKYC qua Mobile Banking, bước chụp ảnh Căn cước công dân (CCCD) có tỷ lệ người dùng bị từ chối lên tới 40% do chất lượng ảnh kém (mờ, lóa sáng, mất góc). Bạn cần đặc tả lại màn hình này để cải thiện tỷ lệ thành công (Success Rate).
- **Mục tiêu đánh giá:**  
  - Tư duy thiết kế UX/UI cho công nghệ AI Computer Vision / OCR.
  - Khả năng đặc tả hướng dẫn người dùng và kiểm tra trước (Pre-validation) tại Client.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chỉ mở camera lên cho chụp bình thường rồi gửi lên server, server báo lỗi gì thì hiện lỗi chung chung "Ảnh không hợp lệ".  
  - *Đạt yêu cầu:* Có khung hướng dẫn căn chỉnh viền thẻ; hiển thị thông báo lỗi cụ thể (ví dụ: ảnh mờ hoặc chói sáng).  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế hướng dẫn trước khi chụp (Pre-capture Guide):**
       - Màn hình đồ họa minh họa trực quan: "Đặt thẻ vừa vặn trong khung hình", "Tránh chụp nơi có ánh đèn phản chiếu trực tiếp", "Không chụp từ màn hình máy tính hoặc bản photo".
    2. **Tích hợp kiểm tra tự động tại thiết bị (On-device Edge AI / SDK Validation):**
       - Khung hình camera tự động nhận diện và đổi viền sang màu xanh lá cây khi thẻ nằm đúng góc cạnh.
       - *Kiểm tra độ nét (Blur Detection):* Nếu tay người dùng bị rung -> Hiển thị cảnh báo màu vàng: "Giữ yên điện thoại để lấy nét".
       - *Kiểm tra độ chói (Glare/Flash Detection):* Nếu có vệt sáng che khuất thông tin -> Cảnh báo: "Ảnh bị chói sáng, vui lòng nghiêng nhẹ máy".
       - *Tự động chụp (Auto-capture):* Khi 4 góc thẻ khớp hoàn hảo và độ sáng đạt chuẩn liên tục trong 1.5 giây, ứng dụng tự động chụp mà người dùng không cần bấm nút (giảm rung tay).
    3. **Phản hồi lỗi rõ ràng (Clear Error Feedback):** Nếu OCR phía Server từ chối, trả về mã lỗi kèm hình ảnh khoanh vùng trực quan: "Không nhận diện được số CCCD do bị bóng đèn che khuất. Vui lòng chụp lại."

---

# CẤP ĐỘ KHÁ: CÂU B11 - B20

### TÌNH HUỐNG B11: Đặc tả xác thực Sinh trắc học theo Quyết định 2345/QĐ-NHNN
- **Bối cảnh tình huống:**  
  Theo Quyết định số 2345/QĐ-NHNN của Ngân hàng Nhà nước Việt Nam: Các giao dịch chuyển tiền trực tuyến vượt trên 10 triệu VNĐ/lần HOẶC tổng giá trị giao dịch trong ngày vượt 20 triệu VNĐ bắt buộc phải xác thực bằng dấu hiệu nhận dạng sinh trắc học (Khuôn mặt) khớp đúng với dữ liệu lưu trên chip của CCCD hoặc tài khoản VNeID.
- **Mục tiêu đánh giá:**  
  - Khả năng am hiểu và chuyển hóa quy định pháp luật ngân hàng thành thuật toán logic trong phần mềm.
  - Xử lý các điều kiện biên và tích hợp giải pháp Liveness Detection.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chỉ kiểm tra mỗi điều kiện "giao dịch > 10 triệu" mà bỏ qua điều kiện tổng lũy kế trong ngày vượt 20 triệu; nhầm lẫn giữa FaceID của hệ điều hành điện thoại với Sinh trắc học đối soát Core Ngân hàng.  
  - *Đạt yêu cầu:* Phân tích được cả 2 điều kiện kích hoạt xác thực sinh trắc học; gọi SDK quét khuôn mặt.  
  - *Xuất sắc (Model Answer):*
    1. **Thuật toán kiểm tra điều kiện (Decision Matrix):**
       - Gọi biến: `Amount` (Giá trị giao dịch hiện tại), `Daily_Accumulated` (Tổng số tiền đã chuyển thành công trong ngày của tài khoản chưa qua xác thực sinh trắc học).
       - *Điều kiện kích hoạt Face Authentication:*  
         `IF (Amount > 10.000.000) OR (Daily_Accumulated + Amount > 20.000.000) -> Trigger Biometric Step`.
       - *Lưu ý quan trọng:* Xác thực sinh trắc học ở đây **KHÔNG PHẢI** là FaceID của iOS/Android (vì FaceID của máy có thể bị mở bởi người cầm máy), mà là giải pháp **3D Liveness Detection** so khớp trực tiếp ảnh vector khuôn mặt thực tế với dữ liệu CCCD gắn chip đã lưu trữ tại máy chủ Ngân hàng.
    2. **Xử lý reset lũy kế:**
       - Sau khi khách hàng hoàn tất một giao dịch có xác thực khuôn mặt thành công, biến `Daily_Accumulated` được reset về 0 (hoặc ghi nhận mốc mới), các giao dịch nhỏ sau đó (< 10 triệu) tiếp tục được cộng dồn cho đến khi chạm mốc 20 triệu tiếp theo.
    3. **Ngoại lệ xử lý:** Nếu khách hàng chưa từng đăng ký dữ liệu sinh trắc học CCCD chip với ngân hàng: Hệ thống chặn giao dịch tại màn hình xác nhận, hiển thị thông báo chuyển hướng sang luồng "Thu thập dữ liệu CCCD qua NFC và khuôn mặt" trước khi tiếp tục.

---

### TÌNH HUỐNG B12: Cơ chế Quản lý Thiết bị tin cậy (Device Binding & Single Active Session)
- **Bối cảnh tình huống:**  
  Để phòng chống tội phạm công nghệ cao chiếm quyền điều khiển tài khoản ngân hàng: Ứng dụng Mobile Banking áp dụng chính sách "Mỗi tài khoản chỉ được kích hoạt trên duy nhất một thiết bị di động tại một thời điểm (Single Active Device)". Khách hàng vừa mua điện thoại mới và muốn đăng nhập tài khoản của mình sang máy mới.
- **Mục tiêu đánh giá:**  
  - Năng lực phân tích kiến trúc an toàn định danh người dùng (Identity & Access Management in Banking).
  - Thiết kế luồng chuyển đổi thiết bị an toàn và chống tấn công giả mạo (SIM-swap, chiếm quyền điều khiển từ xa).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Cho phép đăng nhập bình thường chỉ bằng Mật khẩu và SMS OTP; cho phép tài khoản online cùng lúc trên cả 2 máy.  
  - *Đạt yêu cầu:* Nhận diện được thiết bị lạ (New Device ID); bắt buộc hủy kích hoạt ở máy cũ trước khi dùng máy mới.  
  - *Xuất sắc (Model Answer):*
    1. **Nhận diện thiết bị (Device Fingerprinting):**
       - Khi mở app, Client trích xuất chuỗi định danh phần cứng kết hợp mã hóa (UUID, IMEI, Secure Enclave ID) -> Gửi lên Server kiểm tra xem có khớp với `Registered_Device_ID` của tài khoản hay không.
    2. **Luồng kích hoạt thiết bị mới (New Device Onboarding):**
       - *Bước 1:* Khách hàng nhập Tên đăng nhập + Mật khẩu.
       - *Bước 2:* Server phát hiện `Device_ID` không khớp -> Chuyển sang luồng "Đăng nhập trên thiết bị mới".
       - *Bước 3 - Xác thực 3 yếu tố (Multi-factor Authentication):*
         + Yếu tố 1: Gửi mã OTP xác nhận về Số điện thoại đã đăng ký với ngân hàng.
         + Yếu tố 2: Bắt buộc quét khuôn mặt Liveness Detection đối chiếu trực tiếp với ảnh dữ liệu gốc ngân hàng (ngăn chặn kẻ gian đánh cắp điện thoại hoặc hack SIM).
       - *Bước 4 - Khóa phiên thiết bị cũ:* Sau khi xác thực thành công, Server phát tín hiệu hủy phiên (Revoke Token) tại thiết bị cũ ngay lập tức; cập nhật `Registered_Device_ID` sang thiết bị mới.
       - *Bước 5 - Cơ chế làm mát an toàn (Cool-down Period):* Giới hạn hạn mức chuyển tiền tối đa trong vòng 24 giờ đầu tiên sau khi đổi thiết bị (ví dụ: không quá 5 triệu VNĐ/ngày) để giảm thiểu thiệt hại nếu khách hàng bị ép buộc hoặc thao túng tâm lý.

---

### TÌNH HUỐNG B13: Mô hình Phê duyệt 4 mắt (Maker - Checker) trong Ngân hàng số Doanh nghiệp
- **Bối cảnh tình huống:**  
  Khác với khách hàng cá nhân, hệ thống Internet Banking Doanh nghiệp (Corporate Banking) bắt buộc phải tuân thủ nguyên tắc 4 mắt (Maker-Checker Principle). Hãy phân tích và thiết kế ma trận phân quyền phê duyệt lệnh chi lương của một doanh nghiệp có 3 cấp bậc: Kế toán viên (Maker), Kế toán trưởng (Reviewer/Checker 1), Giám đốc (Approver/Checker 2).
- **Mục tiêu đánh giá:**  
  - Hiểu biết về nghiệp vụ quản trị dòng tiền doanh nghiệp (Cash Management) và kiểm soát nội bộ.
  - Kỹ năng xây dựng Workflow đa cấp có điều kiện hạn mức (Tiered Approval Matrix).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Cho phép một người vừa tạo lệnh vừa tự duyệt tiền chuyển đi; không phân biệt được các hạn mức phê duyệt khác nhau.  
  - *Đạt yêu cầu:* Tách biệt vai trò Tạo lệnh và Duyệt lệnh; quy định lệnh chỉ được thực thi sau khi Giám đốc bấm duyệt.  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế Ma trận Phân quyền & Hạn mức (Approval Matrix):**
       - *Vai trò Maker (Kế toán viên):* Chỉ có quyền upload file danh sách lương, kiểm tra tính hợp lệ của tài khoản người nhận, bấm "Tạo lệnh chi". Maker hoàn toàn không có nút "Phê duyệt".
       - *Vai trò Reviewer (Kế toán trưởng):* Kiểm tra danh sách, đối chiếu tổng số tiền với hóa đơn chứng từ. Có quyền: "Chấp thuận chuyển tiếp" hoặc "Từ chối kèm lý do trả về cho Maker sửa".
       - *Vai trò Approver (Giám đốc):*
         + *Quy tắc Hạn mức A (Tổng chi <= 500 triệu):* Chỉ cần 1 cấp duyệt (Kế toán trưởng duyệt là lệnh được đẩy sang Core Banking).
         + *Quy tắc Hạn mức B (Tổng chi > 500 triệu):* Bắt buộc Kế toán trưởng duyệt xong, lệnh chuyển tiếp sang hàng đợi của Giám đốc; Giám đốc ký số bằng Chữ ký số USB Token / Smart CA thì tiền mới chính thức được trừ và giải ngân.
    2. **Ràng buộc kiểm soát chéo (Segregation of Duties):**
       - Hệ thống tự động chặn: Người tạo lệnh (Maker) không thể tự phê duyệt lệnh của chính mình dù người đó có kiêm nhiệm tài khoản admin.
       - Mọi thao tác (Tạo, Sửa, Duyệt, Từ chối) đều được ghi nhận vào nhật ký kiểm toán bất biến (Audit Trail Log) kèm Timestamp, IP, Thiết bị và Chữ ký số.

---

### TÌNH HUỐNG B14: Chuyển đổi phương thức xác thực từ SMS OTP sang Smart OTP
- **Bối cảnh tình huống:**  
  Ngân hàng muốn nâng cấp phương thức xác thực giao dịch cho khách hàng từ SMS OTP truyền thống lên Smart OTP (Soft Token tích hợp ngay trong app). Smart OTP có ưu điểm bảo mật cao hơn, không phụ thuộc vào sóng điện thoại viễn thông và có thể tạo mã xác thực offline. Hãy đặc tả luồng kích hoạt Smart OTP lần đầu cho người dùng.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về công nghệ mã hóa OTP (TOTP/HOTP) và các chuẩn an toàn thanh toán trực tuyến.
  - Kỹ năng thiết kế luồng xác thực nâng cao tránh bị chiếm đoạt mã bí mật (Seed Key).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Bật Smart OTP lên dùng ngay mà không cần mã kích hoạt hay mã PIN riêng; lưu trữ mã bảo mật công khai trong mã nguồn.  
  - *Đạt yêu cầu:* Có bước nhập mã PIN Smart OTP (khác mật khẩu đăng nhập); gửi mã kích hoạt qua SMS để liên kết ban đầu.  
  - *Xuất sắc (Model Answer):*
    1. **Luồng kích hoạt 4 bước bảo mật:**
       - *Bước 1 - Khởi tạo yêu cầu:* Người dùng chọn "Kích hoạt Smart OTP" trên app.
       - *Bước 2 - Xác thực sở hữu số điện thoại:* Hệ thống gửi một mã kích hoạt (Activation Code gồm 6 ký tự) qua SMS về số điện thoại chính chủ của khách hàng (hiệu lực trong 5 phút).
       - *Bước 3 - Thiết lập mã PIN Smart OTP:* Khách hàng tạo mã PIN Smart OTP gồm 4 hoặc 6 chữ số. Mã PIN này dùng riêng cho việc mở khóa tạo mã OTP khi giao dịch, hoàn toàn độc lập với mật khẩu đăng nhập app.
       - *Bước 4 - Khởi tạo cặp khóa mật mã (Cryptographic Seed Exchange):* Thiết bị sinh cặp khóa ngẫu nhiên trong phần cứng bảo mật (Secure Enclave / KeyStore), Server ngân hàng đồng bộ thuật toán sinh mã băm thời gian thực (Time-based One-Time Password - TOTP).
    2. **Cơ chế xác thực khi giao dịch:** Khi chuyển tiền, ứng dụng tự động gọi hàm sinh mã Smart OTP ngầm sau khi người dùng nhập đúng mã PIN Smart OTP (hoặc xác thực vân tay/khuôn mặt) -> Ký điện tử lên nội dung giao dịch (Transaction Signing) bao gồm `Số tài khoản nhận + Số tiền` để chống giả mạo nội dung gói tin.

---

### TÌNH HUỐNG B15: Xử lý Giao dịch Treo / Trạng thái không rõ ràng (In-doubt Transaction) khi chuyển tiền NAPAS 247
- **Bối cảnh tình huống:**  
  Khách hàng thực hiện lệnh chuyển khoản 50 triệu VNĐ sang ngân hàng đối tác qua hệ thống NAPAS 247. 
  - Tại hệ thống Core Banking của ngân hàng gửi: Tiền đã bị trừ thành công trong tài khoản người gửi.
  - Tuy nhiên, khi kết nối sang NAPAS: Sau 30 giây chờ đợi, kết nối bị mất gói tin (Network Timeout), hệ thống không nhận được phản hồi là giao dịch Thành công hay Thất bại từ phía NAPAS.  
  Khách hàng nhìn thấy thông báo lỗi và gọi điện lên tổng đài bức xúc vì tiền bị trừ nhưng tài khoản người nhận chưa có tiền. Là ITBA phụ trách kênh Chuyển mạch, bạn đặc tả cơ chế xử lý bài toán này như thế nào?
- **Mục tiêu đánh giá:**  
  - Hiểu biết sâu sắc về tính chất bất đồng bộ và rủi ro trong mạng lưới chuyển mạch tài chính liên ngân hàng.
  - Khả năng thiết kế State Machine (Máy trạng thái) và cơ chế tự động đối soát (Auto-reconciliation / Reversal job).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Báo ngay giao dịch "Thất bại" và tự động hoàn tiền ngay lập tức khi chưa có xác nhận từ NAPAS (dẫn tới nguy cơ ngân hàng bị mất tiền nếu bên kia thực ra đã nhận được); hoặc báo "Thành công" bừa bãi.  
  - *Đạt yêu cầu:* Chuyển giao dịch sang trạng thái "Đang xử lý / Chờ kết quả"; hiển thị thông báo khách hàng chờ kiểm tra.  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế Máy trạng thái (State Machine):**
       - Khi timeout xảy ra, chuyển trạng thái giao dịch sang `PENDING_INQUIRY` (Giao dịch đang chờ tra cứu), tuyệt đối **KHÔNG ĐƯỢC** tự ý hoàn tiền (Refund) hoặc báo thành công ngay.
    2. **Cơ chế Tự động Tra vấn (Auto-Inquiry Mechanism):**
       - Hệ thống tự động kích hoạt tác vụ ngầm (Background Worker) gửi bản tin vấn tin trạng thái (`Transaction Status Inquiry`) sang NAPAS sau mỗi khoảng thời gian định sẵn (theo thuật toán Exponential Backoff: sau 1 phút, 3 phút, 5 phút, 15 phút).
       - *Kịch bản 1:* NAPAS trả về `SUCCESS` -> Hệ thống cập nhật giao dịch sang `COMPLETED`, bắn thông báo OTT: "Giao dịch chuyển tiền đã được chuyển thành công tới người nhận".
       - *Kịch bản 2:* NAPAS trả về `FAILED` / `TIMEOUT_EXPIRED` (Giao dịch không thành công tại ngân hàng nhận) -> Hệ thống Core Banking kích hoạt bút toán đảo (Auto-Reversal Entry): Cộng hoàn trả 50 triệu VNĐ lại vào tài khoản người gửi kèm tin nhắn giải thích rõ ràng.
    3. **Trải nghiệm phía người dùng (UX):**
       - Màn hình kết quả không hiện màu đỏ chữ Lỗi, mà hiện màu vàng: "Giao dịch đang được xử lý liên ngân hàng. Tiền của Quý khách đang được chuyển mạch an toàn. Kết quả chính thức sẽ được thông báo trong vòng 15 - 30 phút."

---

### TÌNH HUỐNG B16: Xử lý Tự động Đáo hạn và Tái tục Sổ tiết kiệm khi rơi vào Ngày nghỉ Lễ
- **Bối cảnh tình huống:**  
  Khách hàng gửi tiết kiệm online kỳ hạn 6 tháng, chọn phương thức tái tục: *"Tự động tất toán cả Gốc và Lãi vào Tài khoản thanh toán khi đến ngày đáo hạn"*. Ngày đáo hạn của sổ tiết kiệm rơi đúng vào ngày mùng 2 Tết Nguyên Đán (ngày nghỉ lễ toàn quốc theo quy định nhà nước, hệ thống giao dịch tại quầy đóng cửa, chỉ có kênh số vận hành). Hãy đặc tả logic tính toán và hạch toán tự động của hệ thống.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về quy tắc tính lãi suất và lịch làm việc ngân hàng (Banking Business Day / Holiday Calendar).
  - Khả năng xử lý các trường hợp biên của hệ thống tính toán Core Banking.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Bỏ qua kỳ nghỉ lễ, ép hạch toán sai ngày làm việc kế tiếp mà không tính thêm tiền lãi của các ngày nghỉ lễ; hoặc không hạch toán được làm treo giao dịch.  
  - *Đạt yêu cầu:* Nhận biết được ngày nghỉ lễ; biết rằng tiền gửi tiết kiệm online có thể tự động chạy batch job trong ngày nghỉ hoặc chuyển sang ngày làm việc đầu tiên kế tiếp có tính lãi phát sinh.  
  - *Xuất sắc (Model Answer):*
    1. **Quy tắc ngày làm việc theo Luật Các Tổ chức Tín dụng:**
       - Đối với Tiết kiệm Online (Kênh số hoạt động 24/7): Hệ thống Core Banking hiện đại hoàn toàn có thể chạy Batch Job tự động tất toán đúng ngày mùng 2 Tết và ghi có vào tài khoản thanh toán của khách hàng ngay trong ngày.
       - *Trường hợp quy định ngân hàng quy định ngày chuyển tiền phải là Ngày làm việc tiếp theo (Next Business Day):*
         + Ngày đáo hạn thực tế sẽ được dời từ mùng 2 Tết sang Ngày làm việc đầu tiên sau kỳ nghỉ Tết (ví dụ: mùng 6 Tết).
         + *Quy tắc tính lãi bổ sung:* Trong những ngày nghỉ lễ kéo dài (từ mùng 2 đến mùng 5 Tết), số tiền gốc sẽ được ngân hàng tự động tính thêm lãi suất theo mức **Lãi suất không kỳ hạn** hiện hành tính trên số ngày nghỉ thực tế: `Tiền lãi nghỉ lễ = Tiền gốc x Lãi suất không kỳ hạn x Số ngày nghỉ lễ / 365`.
         + Đến sáng ngày làm việc đầu tiên, hệ thống tự động tất toán: `Tổng tiền chi trả = Tiền gốc + Tiền lãi đúng hạn của 6 tháng + Tiền lãi phát sinh trong các ngày nghỉ lễ`.

---

### TÌNH HUỐNG B17: Thiết kế luồng Xử lý Cảnh báo Gian lận (Fraud Detection Trigger)
- **Bối cảnh tình huống:**  
  Hệ thống Giám sát Gian lận (Fraud Management System - FMS) phát hiện tài khoản của một khách hàng vốn chỉ chi tiêu tại Hà Nội đột nhiên phát sinh một giao dịch chuyển khoản 80 triệu VNĐ vào lúc 03:30 sáng từ một địa chỉ IP tại một quốc gia Đông Âu, thông qua một thiết bị chưa từng được đăng ký trước đây.
- **Mục tiêu đánh giá:**  
  - Năng lực tư duy phòng thủ rủi ro an ninh mạng ngân hàng.
  - Phân tích luồng chặn giao dịch, bảo vệ số dư và quy trình can thiệp hỗ trợ khách hàng.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Vẫn cho giao dịch đi qua bình thường nếu người dùng nhập đúng mật khẩu; hoặc khóa vĩnh viễn tài khoản mà không có quy trình xác minh.  
  - *Đạt yêu cầu:* Nhận diện được các chỉ số rủi ro (IP lạ, giờ lạ, tiền lớn); tạm dừng giao dịch để xác minh.  
  - *Xuất sắc (Model Answer):*
    1. **Cơ chế Chặn rủi ro thời gian thực (Real-time Blocking):**
       - Khi điểm số rủi ro (Risk Score) vượt ngưỡng an toàn (ví dụ: Score > 85/100): Hệ thống tự động từ chối giao dịch ngay lập tức (Trigger Action: `REJECT_AND_HOLD`).
       - Tạm thời khóa tính năng chuyển tiền ra ngoài (Outward Transfer) của tài khoản trong 24h để ngăn ngừa kẻ gian tẩu tán tiền.
    2. **Đa kênh cảnh báo khẩn cấp:**
       - Gửi thông báo khẩn cấp đa kênh (SMS + Email + Voice Call tự động từ tổng đài ngân hàng): *"Cảnh báo bảo mật: Ngân hàng vừa phát hiện giao dịch bất thường 80.000.000đ từ thiết bị lạ lúc 03:30. Chúng tôi đã tạm dừng giao dịch này để bảo vệ tài khoản của Quý khách."*
       - Cung cấp đường link khẩn cấp hoặc nút bấm một chạm trên SMS/Email: "Nếu không phải Quý khách thực hiện, bấm vào đây để KHÓA TOÀN BỘ TÀI KHOẢN VÀ THẺ ngay lập tức".
    3. **Quy trình Mở khóa tài khoản an toàn:**
       - Để mở lại tài khoản, khách hàng không thể mở online bằng mật khẩu thông thường mà bắt buộc phải liên hệ Hotline tổng đài (trả lời bộ câu hỏi định danh bảo mật cá nhân) hoặc mang CCCD ra quầy giao dịch để xác minh trực tiếp.

---

### TÌNH HUỐNG B18: Quy trình Tra soát Khiếu nại Giao dịch ATM Liên ngân hàng (Dispute Process)
- **Bối cảnh tình huống:**  
  Khách hàng sở hữu thẻ ATM của Ngân hàng A, thực hiện rút 3 triệu VNĐ tại cây ATM của Ngân hàng B. Cây ATM phát ra tiếng đếm tiền nhưng sau đó màn hình báo lỗi và nhả thẻ ra, tiền mặt không ra khỏi khay. Tuy nhiên, 1 phút sau điện thoại của khách hàng nhận được tin nhắn SMS từ Ngân hàng A thông báo tài khoản đã bị trừ 3 triệu VNĐ. Khách hàng gọi lên Ngân hàng A yêu cầu đòi lại tiền.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về quy trình tra soát và bù trừ thanh toán điện tử liên ngân hàng (Dispute & Settlement via NAPAS).
  - Kỹ năng xây dựng phân hệ quản lý khiếu nại (Dispute Management Module) cho ITBA.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Bảo khách hàng tự chạy sang Ngân hàng B mà đòi tiền; không nắm được thời hạn tra soát theo quy định NHNN.  
  - *Đạt yêu cầu:* Ngân hàng A tiếp nhận yêu cầu khiếu nại; giải thích cho khách hàng thời hạn xử lý (thường tối đa 30 - 45 ngày làm việc theo quy định).  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế phân hệ Tra soát trực tuyến trên App (Self-service Dispute):**
       - Cho phép khách hàng vào ngay giao dịch bị lỗi trong mục Lịch sử, bấm nút "Yêu cầu tra soát".
       - Form tra soát tự động điền sẵn: Mã giao dịch (Trace Number/RRN), Số thẻ, Số tiền, Thời gian, Vị trí cây ATM của Ngân hàng B. Khách hàng chỉ cần chọn lý do: "Máy không nhả tiền nhưng tài khoản đã bị trừ".
    2. **Quy trình vận hành kỹ thuật liên ngân hàng (Back-office Workflow):**
       - *Bước 1:* Hệ thống Ngân hàng A tự động phát sinh bản tin tra soát điện tử gửi sang Trung tâm Chuyển mạch NAPAS.
       - *Bước 2:* NAPAS chuyển tiếp yêu cầu sang Ngân hàng B (Ngân hàng quản lý máy ATM).
       - *Bước 3 - Đối soát quỹ vật lý:* Đội tiếp quỹ của Ngân hàng B tiến hành kiểm quỹ ATM, xuất file nhật ký điện tử (Electronic Journal - EJ) của cây ATM đó. Nếu số dư tiền mặt thực tế trong két dư đúng 3 triệu đồng khớp với mã lỗi nhả tiền -> Ngân hàng B xác nhận chấp thuận khiếu nại.
       - *Bước 4 - Quyết toán:* NAPAS thực hiện bù trừ tiền từ Ngân hàng B về Ngân hàng A. Ngân hàng A tự động ghi có trả lại 3 triệu đồng vào tài khoản của khách hàng kèm thông báo SMS xin lỗi về sự bất tiện.

---

### TÌNH HUỐNG B19: Đặc tả logic Tính lãi và Thu hồi nợ cho Hạn mức Vay Thấu chi (Overdraft Facility)
- **Bối cảnh tình huống:**  
  Ngân hàng cấp cho khách hàng nhận lương qua tài khoản một hạn mức thấu chi (Overdraft) là 50 triệu VNĐ, lãi suất 18%/năm. Số dư thực tế của khách hàng là 0 đồng. Ngày 01/10, khách hàng rút chi tiêu 20 triệu VNĐ (tài khoản hiển thị số dư khả dụng âm -20.000.000 VNĐ). Đến ngày 10/10, khách hàng được công ty trả lương 35 triệu VNĐ vào tài khoản này.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về nguyên lý sản phẩm tín dụng ngắn hạn (Thấu chi / Tín chấp).
  - Khả năng xây dựng công thức tính lãi theo số ngày thực tế và thứ tự ưu tiên thanh toán nợ tự động trong Core Banking.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Tính lãi trên toàn bộ hạn mức 50 triệu thay vì số tiền thực tế sử dụng; không biết cách trích nợ tự động khi có tiền vào.  
  - *Đạt yêu cầu:* Tính đúng lãi trên 20 triệu trong khoảng thời gian từ ngày 01 đến 10/10; tiền lương vào sẽ tự động bù đắp số dư âm.  
  - *Xuất sắc (Model Answer):*
    1. **Quy tắc tính lãi dồn tích hàng ngày (Daily Accrued Interest):**
       - Lãi thấu chi được tính vào cuối mỗi ngày dựa trên dư nợ thực tế cuối ngày:  
         `Lãi ngày = Dư nợ thấu chi cuối ngày x (Lãi suất năm / 365)`.
       - Từ ngày 01/10 đến ngày 09/10 (9 ngày):  
         `Tiền lãi = 20.000.000 x (18% / 365) x 9 ngày = 88.767 VNĐ`.
    2. **Quy tắc Thứ tự Thu nợ tự động (Waterfall Debt Recovery):**
       - Khi dòng tiền 35.000.000 VNĐ đổ vào tài khoản vào ngày 10/10, hệ thống Core Banking tự động kích hoạt tiến trình hạch toán cấn trừ nợ ngay lập tức theo thứ tự ưu tiên:
         + *Ưu tiên 1:* Thu hồi phí phát sinh (nếu có).
         + *Ưu tiên 2:* Thu hồi toàn bộ tiền lãi thấu chi tích dồn (88.767 VNĐ).
         + *Ưu tiên 3:* Thu hồi nợ gốc thấu chi (-20.000.000 VNĐ).
         + *Phần còn lại:* Ghi có vào số dư khả dụng thực của khách hàng (`35.000.000 - 20.088.767 = +14.911.233 VNĐ`). Hạn mức thấu chi 50 triệu được hồi phục trọn vẹn 100%.

---

### TÌNH HUỐNG B20: Đăng ký Mở Thẻ tín dụng Online tích hợp Tra cứu Dữ liệu Tín dụng CIC
- **Bối cảnh tình huống:**  
  Khách hàng thực hiện nộp hồ sơ mở thẻ tín dụng 100% online trên ứng dụng ngân hàng. Để phê duyệt hạn mức thẻ tự động mà không cần thẩm định giấy tờ thủ công, hệ thống cần tích hợp API tự động truy vấn sang Trung tâm Thông tin Tín dụng Quốc gia (CIC) thuộc Ngân hàng Nhà nước.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về chấm điểm tín dụng và phân loại nợ xấu tại Việt Nam.
  - Thiết kế luồng xử lý API bên thứ ba (Third-party Integration) có điều kiện chấp thuận/từ chối tự động.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Phê duyệt thẻ mà không kiểm tra lịch sử nợ xấu; không yêu cầu khách hàng đồng ý điều khoản chia sẻ dữ liệu tín dụng (vi phạm pháp luật).  
  - *Đạt yêu cầu:* Có bước xin phép khách hàng tra cứu CIC; phân loại được khách hàng có nợ xấu thì từ chối.  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế bước chấp thuận pháp lý (Consent Management):**
       - Bắt buộc hiển thị điều khoản: *"Tôi đồng ý cho phép Ngân hàng truy vấn thông tin lịch sử tín dụng của tôi tại CIC để phục vụ thẩm định hồ sơ mở thẻ"* kèm checkbox xác nhận và ký bằng Smart OTP trước khi hệ thống phát lệnh gọi API CIC.
    2. **Quy tắc phân loại và Ra quyết định tự động (Automated Underwriting Rules):**
       - Gọi API sang CIC với tham số `Số CCCD`:
         + *Trường hợp 1 - Rủi ro cao (Từ chối tự động):* Khách hàng có nợ Nhóm 2 (Nợ cần chú ý) trong vòng 12 tháng gần nhất HOẶC có nợ Nhóm 3 đến Nhóm 5 (Nợ xấu: Dưới tiêu chuẩn, Nghi ngờ, Có khả năng mất vốn) trong 3 năm qua -> Hệ thống tự động từ chối mở thẻ, hiển thị thông báo lịch sự: "Rất tiếc, hồ sơ của Quý khách hiện chưa đáp ứng đủ tiêu chí tín dụng của ngân hàng".
         + *Trường hợp 2 - Đạt chuẩn (Phê duyệt hạn mức sơ bộ):* Khách hàng chỉ có nợ Nhóm 1 (Nợ đủ tiêu chuẩn) và điểm tín dụng CIC đạt từ Hạng 1 đến Hạng 4 -> Hệ thống chuyển tiếp dữ liệu sang Module chấm điểm nội bộ kết hợp với luồng thu nhập hàng tháng để đề xuất cấp hạn mức thẻ tự động (ví dụ: Hạn mức 50 triệu đồng).

---

# CẤP ĐỘ KHÓ: CÂU B21 - B30

### TÌNH HUỐNG B21: Bảo toàn tính Toàn vẹn Giao dịch Tài chính (ACID) và Kiến trúc Hạch toán Kép (Double-entry Bookkeeping)
- **Bối cảnh tình huống:**  
  Trong một giao dịch thanh toán hóa đơn tiền điện 2.000.000 VNĐ trên Internet Banking: Hệ thống cần thực hiện 2 bút toán: (1) Trừ tiền 2.000.000 VNĐ từ tài khoản khách hàng (Ghi Nợ - Debit) và (2) Cộng tiền 2.000.000 VNĐ vào tài khoản trung gian của Công ty Điện lực tại ngân hàng (Ghi Có - Credit). Giả sử bước 1 đã thành công nhưng bước 2 bị sập nguồn server do lỗi kết nối database. Hãy phân tích cơ chế mà ITBA cần đặc tả để đảm bảo tính toàn vẹn dữ liệu kế toán ngân hàng.
- **Mục tiêu đánh giá:**  
  - Nắm vững 4 thuộc tính ACID (Atomicity, Consistency, Isolation, Durability) trong hệ thống tài chính.
  - Hiểu biết về nguyên lý hạch toán kép và mẫu thiết kế kiến trúc phân tán (Distributed Transaction / Saga Pattern).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Xem nhẹ sự cố, cho rằng chỉ cần lập trình viên dùng lệnh `try-catch` bình thường là xong; để xảy ra tình trạng tiền bị trừ nhưng không có tài khoản đối ứng.  
  - *Đạt yêu cầu:* Nêu được nguyên tắc Atomicity (Tính nguyên tử - Hoặc tất cả cùng thành công, hoặc cùng thất bại). Phải có cơ chế Rollback bước 1.  
  - *Xuất sắc (Model Answer):*
    1. **Nguyên lý Kế toán kép bắt buộc (Double-Entry Balance):**
       - Trong mọi thời điểm: `Tổng Nợ (Total Debit) = Tổng Có (Total Credit)`. Không bao giờ được phép tồn tại một bút toán đơn lẻ chỉ trừ tiền khách hàng mà không có tài khoản thụ hưởng hoặc tài khoản treo đối ứng.
    2. **Đặc tả Cơ chế Bảo toàn giao dịch phân tán (Saga Orchestration / Two-Phase Commit):**
       - Khi bước 2 (Ghi Có cho Công ty Điện lực) thất bại hoặc timeout: Hệ thống Điều phối Giao dịch (Transaction Orchestrator) bắt buộc phải kích hoạt ngay lập tức **Giao dịch bù trừ (Compensating Transaction)**: Tự động hoàn lại 2.000.000 VNĐ vào tài khoản khách hàng kèm ghi chú "Hủy giao dịch thanh toán hóa đơn thất bại".
       - Nếu hệ thống bị sập nguồn vật lý giữa chừng: Cơ chế Database WAL (Write-Ahead Logging) và Message Queue Idempotency đảm bảo khi server khởi động lại sẽ quét nhật ký trạng thái chưa hoàn tất để thực hiện Rollback tự động, đưa số dư hệ thống về trạng thái nhất quán tuyệt đối (Consistency).

---

### TÌNH HUỐNG B22: Xử lý Tác vụ Khóa sổ Đóng ngày (EOD - End of Day) của Core Banking mà không làm Gián đoạn Kênh số 24/7
- **Bối cảnh tình huống:**  
  Các hệ thống Core Banking truyền thống (như T24, Finacle, Flexcube) mỗi đêm đều phải thực hiện tiến trình chạy khóa sổ cuối ngày (End of Day - EOD) kéo dài từ 23:00 đến 00:30 để tính lãi, trích lập dự phòng và kết chuyển sổ cái. Trong thời gian EOD này, cơ sở dữ liệu Core Banking bị khóa (Lock) hoặc chuyển sang chế độ Read-only. Tuy nhiên, khách hàng sử dụng Mobile Banking vẫn có nhu cầu chuyển tiền liên ngân hàng NAPAS 247 và quẹt thẻ mua sắm xuyên đêm. Là ITBA, bạn giải quyết bài toán mâu thuẫn này như thế nào?
- **Mục tiêu đánh giá:**  
  - Hiểu biết sâu sắc về kiến trúc vận hành của Core Banking và kênh số (Digital Channels).
  - Năng lực thiết kế giải pháp Stand-in Processing (STIP) và Shadow Balance.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chấp nhận đóng cửa toàn bộ ứng dụng Mobile Banking và chặn mọi giao dịch trong 1.5 tiếng mỗi đêm; gây trải nghiệm tồi tệ cho người dùng.  
  - *Đạt yêu cầu:* Đề xuất cơ chế tạm giữ giao dịch trong hàng đợi (Queue) chờ EOD chạy xong thì hạch toán sau.  
  - *Xuất sắc (Model Answer):*
    1. **Kiến trúc Xử lý Thay thế (Stand-in Processing - STIP) & Tài khoản bóng (Shadow Balance):**
       - *Trước khi Core Banking bước vào EOD:* Kênh Digital Banking chụp lại ảnh chụp số dư (Snapshot of Balance) của toàn bộ khách hàng sang một cơ sở dữ liệu đệm độc lập (In-memory Database như Redis / Cache Cluster).
       - *Trong thời gian EOD diễn ra (23:00 - 00:30):*
         + Kênh Digital không gọi trực tiếp vào Core Banking.
         + Khi khách hàng phát sinh giao dịch chuyển tiền ra ngoài: Hệ thống kiểm tra số dư trên Shadow Balance. Nếu đủ tiền -> Giảm số dư khả dụng trên Shadow Balance, cho phép lệnh chuyển tiền NAPAS 247 thực thi bình thường.
         + Đồng thời, ghi toàn bộ các bản ghi giao dịch này vào một Hàng đợi an toàn (Persistent Message Queue - Apache Kafka/RabbitMQ) với cờ trạng thái `PENDING_CORE_POSTING`.
    2. **Đồng bộ sau khi EOD hoàn tất (Post-EOD Reconciliation):**
       - Ngay khi Core Banking hoàn thành EOD và mở ngày mới (Start of Day - SOD): Hệ thống Worker tự động lấy các giao dịch từ Message Queue để đẩy tuần tự vào Core Banking thực hiện bút toán hạch toán chính thức mà không làm thất thoát một đồng nào của ngân hàng.

---

### TÌNH HUỐNG B23: Tích hợp eKYC đọc thẻ CCCD gắn chip qua NFC kết hợp Xác thực Cơ sở Dữ liệu Bộ Công An
- **Bối cảnh tình huống:**  
  Ngân hàng nâng cấp quy trình eKYC bằng cách yêu cầu người dùng áp thẻ CCCD gắn chip vào mặt sau điện thoại để đọc dữ liệu qua sóng NFC (chuẩn ICAO 9303) và truyền dữ liệu xác thực sang Cơ sở dữ liệu quốc gia về dân cư (Bộ Công An). Hãy đặc tả các kịch bản ngoại lệ xử lý khi: (1) Điện thoại người dùng không có phần cứng NFC, và (2) API kết nối sang cổng xác thực của Bộ Công An bị nghẽn mạng (Timeout).
- **Mục tiêu đánh giá:**  
  - Am hiểu kiến trúc tích hợp dịch vụ công và định danh quốc gia.
  - Khả năng thiết kế Fallback Flow (Luồng dự phòng an toàn) đảm bảo trải nghiệm khách hàng không bị tắc nghẽn hoàn toàn.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Nếu máy không có NFC thì lập tức đuổi khách hàng đi; nếu API Bộ Công An lỗi thì làm app bị crash hoặc treo vô tận.  
  - *Đạt yêu cầu:* Kiểm tra được tính năng NFC của thiết bị; có xử lý timeout khi gọi API bên thứ ba.  
  - *Xuất sắc (Model Answer):*
    1. **Xử lý Ngoại lệ 1: Thiết bị không hỗ trợ phần cứng NFC:**
       - Kiểm tra tính năng bằng Device Hardware API: `IF device.hasNFC() == FALSE`.
       - *Fallback Flow:* Hệ thống không chặn khách hàng mở tài khoản mà chuyển hướng sang luồng eKYC cơ bản (Chụp ảnh 2 mặt CCCD + Quét khuôn mặt 3D).
       - *Ràng buộc nghiệp vụ (Risk Mitigation):* Tài khoản mở theo luồng không có NFC sẽ được cấp hạn mức giao dịch tạm thời ở mức thấp nhất (Hạn mức Tầng 0: tối đa 5 triệu VNĐ/ngày). App hiển thị hướng dẫn khách hàng mang CCCD ra quầy giao dịch hoặc mượn thiết bị có NFC của người thân để hoàn tất xác thực chip nâng hạn mức sau.
    2. **Xử lý Ngoại lệ 2: API xác thực Bộ Công An bị nghẽn (Timeout > 15s):**
       - Áp dụng mẫu kiến trúc **Circuit Breaker** (Ngắt mạch tự động) để tránh treo nghẽn hàng loạt kết nối app.
       - Lưu dữ liệu đã đọc từ chip (đã được ký số bằng chứng chỉ số của thẻ) vào hàng đợi mã hóa bảo mật cấp độ cao (Encrypted Queue).
       - Thông báo cho khách hàng: "Hệ thống kết nối Cơ sở dữ liệu Dân cư đang bảo trì đột xuất. Chúng tôi đã tiếp nhận hồ sơ của Quý khách an toàn. Kết quả phê duyệt tài khoản sẽ được gửi qua SMS/Email trong vòng tối đa 2 giờ làm việc." (Chuyển từ xử lý thời gian thực sang xử lý bán tự động/bất đồng bộ).

---

### TÌNH HUỐNG B24: Hệ thống Sàng lọc Chống rửa tiền và Cấm vận quốc tế (AML Sanctions Screening)
- **Bối cảnh tình huống:**  
  Ngân hàng triển khai kênh Thanh toán Quốc tế (Chuyển tiền kiều hối, thanh toán L/C xuất nhập khẩu qua mạng lưới SWIFT theo chuẩn tin điện ISO 20022). Tất cả các điện chuyển tiền đi và đến đều bắt buộc phải đi qua Hệ sinh thái Sàng lọc Chống rửa tiền (AML Sanctions Screening Engine) để kiểm tra danh sách cấm vận trước khi phát hành. Hãy đặc tả cơ chế lọc danh sách và xử lý khi phát hiện nghi vấn.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về luật phòng chống rửa tiền (AML/CFT), các danh sách đen quốc tế (OFAC, UN, HMT) và PEP (Người có ảnh hưởng chính trị).
  - Kỹ năng thiết kế luồng xử lý Fuzzy Matching (So khớp chuỗi mờ) và xử lý ngoại lệ pháp lý.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chỉ so sánh tên chính xác 100% bằng câu lệnh SQL `WHERE Name = 'abc'`; cho phép tiền chuyển đi ngay mà không kiểm tra danh sách cấm vận.  
  - *Đạt yêu cầu:* So khớp tên người gửi/người nhận với danh sách cấm vận; chặn giao dịch nếu trùng tên.  
  - *Xuất sắc (Model Answer):*
    1. **Cơ chế So khớp mờ (Fuzzy Matching Engine):**
       - Không thể dùng so sánh tuyệt đối vì tên quốc tế có nhiều cách phiên âm hoặc đảo thứ tự họ tên. Hệ thống AML áp dụng các thuật toán tương đồng chuỗi (Jaro-Winkler, Levenshtein Distance) với ngưỡng nhạy cảm (Sensitivity Threshold) quy định (ví dụ: Match Score >= 85%).
       - Các trường bắt buộc quét: Tên người gửi, Tên người thụ hưởng, Ngân hàng trung gian, Quốc gia xuất phát/đích đến, Nội dung chuyển tiền.
    2. **Xử lý Phân luồng Cảnh báo (Alert Workflow):**
       - *Mức 1 - Không trùng khớp (Score < 85%):* Điện chuyển tiền tự động thông qua (Straight-Through Processing - STP) sang cổng SWIFT Gateway.
       - *Mức 2 - Nghi vấn trùng khớp (Potential Hit - Score >= 85%):* Hệ thống tự động giữ lệnh lại (Status: `HELD_FOR_COMPLIANCE`), tuyệt đối không gửi điện ra ngoài và không trừ/cộng tiền vào tài khoản.
       - Chuyển giao dịch vào Hàng đợi của Chuyên viên Tuân thủ (Compliance Officer) để thẩm định thủ công:
         + Nếu là Trùng ngẫu nhiên (False Positive): Chuyên viên bấm "Bỏ qua & Phê duyệt", ghi rõ lý do vào biên bản kiểm toán điện tử.
         + Nếu là Trùng thật (True Positive): Chuyên viên thực hiện phong tỏa giao dịch, tạo Báo cáo Giao dịch Đáng ngờ (Suspicious Transaction Report - STR) gửi lên Cục Phòng, Chống Rửa Tiền thuộc NHNN theo quy định pháp luật.

---

### TÌNH HUỐNG B25: Module Đối soát Đa bên (Multi-party Reconciliation) và Xử lý Sai lệch (Breaks)
- **Bối cảnh tình huống:**  
  Mỗi ngày, ngân hàng xử lý hàng trăm nghìn giao dịch thanh toán trực tuyến liên kết với một Sàn Thương mại điện tử lớn thông qua Cổng thanh toán trung gian. Cứ vào 08:00 sáng hàng ngày, hệ thống Đối soát tự động (Automated Reconciliation System) nhận 3 file dữ liệu giao dịch của ngày hôm trước (Day T-1) từ: (1) Kênh Digital Banking, (2) Cổng thanh toán, và (3) Core Banking. Hãy thiết kế logic phân loại các trường hợp sai lệch (Reconciliation Breaks) và quy trình xử lý bù trừ tự động.
- **Mục tiêu đánh giá:**  
  - Năng lực phân tích nghiệp vụ đối soát kế toán và giải bài toán dữ liệu tài chính đa bên.
  - Thiết kế quy trình xử lý chênh lệch (Exception & Settlement Handling).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chỉ kiểm tra tổng số tiền mà không đối chiếu chi tiết từng mã giao dịch; không chỉ ra được các kịch bản sai lệch có thể xảy ra.  
  - *Đạt yêu cầu:* So khớp theo Mã giao dịch (Transaction ID/Ref ID); tìm ra các giao dịch có ở bên A mà không có ở bên B.  
  - *Xuất sắc (Model Answer):*
    1. **Thuật toán Khớp giao dịch (Matching Rules):**
       - Khóa khớp nối duy nhất (Unique Match Key): `Partner_Trans_ID` + `Bank_Trans_ID` + `Amount` + `Transaction_Date`.
    2. **Phân loại 4 trạng thái Sai lệch (Reconciliation Breaks):**
       - *Loại 1 - Match 100% (Khớp hoàn hảo):* Giao dịch tồn tại ở cả 3 hệ thống với số tiền và trạng thái thành công giống hệt nhau -> Tự động đưa vào danh sách quyết toán tiền sạch (Settlement Cleared).
       - *Loại 2 - Core trừ tiền nhưng Đối tác báo không nhận được (Break Type A):* Ngân hàng đã trừ tiền khách hàng nhưng đối tác gặp lỗi timeout -> Tự động tạo bút toán hoàn tiền (Auto-Refund) cho khách hàng trong phiên đối soát sáng hôm sau.
       - *Loại 3 - Đối tác ghi nhận đơn hàng thành công nhưng Core chưa trừ tiền (Break Type B - Rủi ro thất thoát):* Thường do lỗi bypass hoặc rớt mạng ở bước callback -> Hệ thống đưa vào hàng đợi cảnh báo khẩn cấp để truy thu hoặc yêu cầu đối tác tạm dừng xuất kho hàng hóa.
       - *Loại 4 - Sai lệch số tiền (Amount Mismatch):* Cùng mã giao dịch nhưng số tiền ghi nhận giữa hai bên chênh lệch -> Chuyển sang bảng kê Tra soát Thủ công (Manual Investigation) cho kế toán can thiệp.

---

### TÌNH HUỐNG B26: Quy trình Xử lý Khiếu nại Hoàn tiền (Chargeback) cho Giao dịch Thẻ Quốc tế (Visa / Mastercard)
- **Bối cảnh tình huống:**  
  Một chủ thẻ tín dụng Visa của ngân hàng bạn phát hiện thẻ bị trừ 1.200 USD tại một website bán đồ điện tử ở Mỹ trong khi khách hàng đang ở Việt Nam và vẫn cầm thẻ vật lý trong tay. Khách hàng khiếu nại giao dịch gian lận và yêu cầu hoàn tiền. Hãy mô hình hóa quy trình giải quyết tranh chấp (Dispute / Chargeback Lifecycle) theo chuẩn quốc tế của Tổ chức Thẻ Visa.
- **Mục tiêu đánh giá:**  
  - Hiểu biết về hệ sinh thái thanh toán thẻ quốc tế (Card Scheme Rules - Visa/Mastercard).
  - Kỹ năng phân tích các giai đoạn tranh chấp pháp lý và tài chính giữa Ngân hàng Phát hành (Issuer) và Ngân hàng Thanh toán (Acquirer).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Trả lời đơn giản là "lấy tiền từ tài khoản người bán trả lại cho khách"; không nắm được các bước theo luật thẻ quốc tế.  
  - *Đạt yêu cầu:* Nêu được vai trò Ngân hàng Phát hành và Ngân hàng Thu hộ; có bước yêu cầu chứng từ hóa đơn từ bên bán.  
  - *Xuất sắc (Model Answer):*
    1. **Mô hình hóa 4 giai đoạn Chargeback theo chuẩn Visa:**
       - *Giai đoạn 1 - Tiếp nhận & Khóa thẻ (Immediate Action):* Khóa thẻ ngay lập tức để chặn giao dịch phát sinh tiếp theo; Ghi nhận yêu cầu khiếu nại gian lận (Reason Code 10.4: Other Fraud - Card-Absent Environment). Ngân hàng phát hành có thể cấp tạm ứng số tiền tranh chấp (Temporary Credit) cho chủ thẻ nếu khách hàng có điểm tín dụng tốt.
       - *Giai đoạn 2 - Khởi tạo Đòi tiền (First Chargeback):* Ngân hàng Phát hành gửi bản tin Chargeback qua mạng lưới VisaNet yêu cầu Ngân hàng Thanh toán (Acquirer phía đơn vị bán hàng) thu hồi 1.200 USD.
       - *Giai đoạn 3 - Phản bác của Đơn vị bán hàng (Representment):* Bên bán có thời hạn (thường là 30 ngày) để cung cấp bằng chứng chứng minh giao dịch hợp lệ (ví dụ: Bằng chứng giao hàng đến đúng địa chỉ chủ thẻ, chữ ký nhận hàng, địa chỉ IP khớp với thông tin đã dùng trước đây).
         + Nếu bằng chứng của bên bán hợp lệ: Khoản tạm ứng bị thu hồi từ tài khoản chủ thẻ.
         + Nếu bên bán không chứng minh được (hoặc giao dịch không có xác thực 3D-Secure OTP): Bên bán chịu toàn bộ trách nhiệm tài chính (Liability Shift).
       - *Giai đoạn 4 - Trọng tài quốc tế (Arbitration):* Nếu hai bên không thống nhất, vụ việc được chuyển lên Hội đồng Trọng tài Visa phán quyết cuối cùng (bên thua kiện chịu thêm án phí trọng tài 500 USD).

---

### TÌNH HUỐNG B27: Đặc tả Kiến trúc Quản lý Cấp quyền Ủy thác (Consent Management) theo chuẩn Open Banking
- **Bối cảnh tình huống:**  
  Ngân hàng bạn đang xây dựng nền tảng Open Banking API cho phép các công ty Công nghệ Tài chính (Fintech / Ví điện tử) kết nối để truy vấn thông tin số dư và lịch sử giao dịch của khách hàng. Theo quy chuẩn bảo mật ngân hàng mở, người dùng phải có toàn quyền cấp phép, theo dõi và hủy bỏ quyền truy cập dữ liệu của bên thứ ba bất kỳ lúc nào.
- **Mục tiêu đánh giá:**  
  - Năng lực thiết kế chuẩn kết nối Open Banking (OAuth 2.0, OpenID Connect, mTLS, FAPI - Financial-grade API).
  - Kỹ năng đặc tả module Quản lý Ủy quyền (Consent Management Module).
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Để bên thứ ba lưu mật khẩu hoặc mã OTP của khách hàng để tự động crawl dữ liệu; không có cơ chế thu hồi quyền.  
  - *Đạt yêu cầu:* Áp dụng cơ chế OAuth 2.0 (Ủy quyền không chia sẻ mật khẩu); người dùng có thể xem danh sách các ứng dụng đã cấp quyền.  
  - *Xuất sắc (Model Answer):*
    1. **Luồng Cấp phép Ủy thác (Consent Granting Flow):**
       - Ứng dụng Fintech chuyển hướng người dùng sang trang Đăng nhập chính thống của Ngân hàng (không bao giờ chia sẻ mật khẩu cho Fintech).
       - *Màn hình Tường minh về Quyền truy cập (Granular Consent Screen):* Liệt kê chi tiết từng phạm vi truy cập (Scope):
         + [x] Xem danh sách tài khoản và số dư khả dụng
         + [x] Xem lịch sử giao dịch trong 90 ngày gần nhất
         + [ ] Quyền thực hiện lệnh chuyển tiền (Tùy chọn)
       - Quy định rõ: Thời hạn hiệu lực của Token truy cập (ví dụ: tối đa 90 ngày).
       - Khách hàng xác nhận bằng Smart OTP -> Ngân hàng cấp `Access_Token` và `Refresh_Token` có phạm vi giới hạn cho Fintech.
    2. **Phân hệ Giám sát quyền ủy thác trên Mobile Banking (Consent Dashboard):**
       - Khách hàng có thể vào mục "Bảo mật & Quyền riêng tư" trên app ngân hàng để xem danh sách: Đang ủy thác dữ liệu cho những ứng dụng nào, cấp từ ngày nào, truy cập gần nhất lúc mấy giờ.
       - Cung cấp nút **"Thu hồi quyền truy cập ngay lập tức (Revoke Consent)"**: Khi khách hàng bấm hủy, toàn bộ token đã cấp cho bên thứ ba bị vô hiệu hóa tức thì trong cơ sở dữ liệu xác thực OAuth2.

---

### TÌNH HUỐNG B28: Xử lý Sự cố Lệch sổ Tiền mặt và Mất điện đột ngột tại Máy Nạp/Rút tiền tự động (CRM)
- **Bối cảnh tình huống:**  
  Khách hàng đến cây CRM (Cash Recycling Machine - Máy nạp và rút tiền đa năng thế hệ mới) để nộp 50 triệu VNĐ tiền mặt vào tài khoản. Khách hàng đã đưa tiền vào khay nhận, máy đóng nắp khay và đang trong quá trình kiểm đếm các tờ tiền thì đột nhiên cây CRM bị chập điện và sập nguồn hoàn toàn. Màn hình tối đen, khay tiền bị khóa chặt, tài khoản của khách hàng chưa được cộng tiền. Khách hàng đứng hoảng loạn trước cây ATM. Hãy đặc tả cơ chế kỹ thuật và quy trình xử lý giải quyết sự cố này.
- **Mục tiêu đánh giá:**  
  - Am hiểu về nguyên lý hoạt động của thiết bị ngoại vi ngân hàng (Hardware - Software interaction, NDC/DDC protocol, XFS layer).
  - Kỹ năng xử lý dữ liệu nhật ký phần cứng (Electronic Journal) và quy trình hạch toán treo kế toán.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Đợi đến kỳ bảo trì định kỳ cuối tháng mới giải quyết; không giải thích được cách thức kiểm tra số tiền thực tế trong máy.  
  - *Đạt yêu cầu:* Hướng dẫn khách hàng liên hệ tổng đài ghi nhận sự cố; mở máy kiểm tra tiền dư trong khay nạp để hạch toán trả khách.  
  - *Xuất sắc (Model Answer):*
    1. **Cơ chế An toàn Phần cứng & Dữ liệu ghi nhớ (Crash Recovery Mechanism):**
       - Theo chuẩn thiết bị XFS: Mọi tờ tiền khi đi qua cảm biến quang học (Note Validator) đều được ghi nhận ngay lập tức vào bộ nhớ bất biến (Non-volatile NVRAM) và file nhật ký điện tử phần cứng (Hardware Electronic Journal - EJ).
       - Khi máy bị sập nguồn đột ngột: Khay tiền tự động khóa chốt cơ học (Solenoid Lock) để đảm bảo không ai có thể cạy phá lấy tiền ra ngoài.
    2. **Quy trình Xử lý Kỹ thuật & Nghiệp vụ Khẩn cấp:**
       - *Khi máy có điện trở lại:* Hệ thống phần mềm ATM Client tự động chạy tiến trình kiểm tra toàn vẹn (Self-diagnostic Bootup): Phát hiện phiên nạp tiền bị gián đoạn giữa chừng (`INTERRUPTED_DEPOSIT_STATE`), tự động chuyển toàn bộ số tiền đang nằm kẹt trên đường chuyền vào két chứa tiền từ chối/tiền nghi ngờ (Retract/Reject Cassette).
       - *Quy trình Bù trừ Khẩn cấp cho Khách hàng:*
         + Khách hàng gọi Hotline cung cấp: Số tài khoản, Vị trí cây CRM, Thời gian bị mất điện.
         + Trung tâm Vận hành Kênh tự động (ATM Ops) trích xuất file log EJ từ xa: Xác minh chính xác trước thời điểm sập nguồn cảm biến đã đếm được bao nhiêu tờ tiền hợp lệ (ví dụ: 100 tờ 500.000 VNĐ = 50.000.000 VNĐ).
         + Core Banking phát lệnh hạch toán tạm ứng treo: Ghi Có ngay 50 triệu VNĐ vào tài khoản khách hàng trong vòng tối đa 2 giờ làm việc mà không bắt khách hàng phải chờ tới ngày mở két vật lý.
         + Bút toán đối ứng được giải tỏa khi đội tiếp quỹ mở két đối soát thực tế vào ngày làm việc kế tiếp.

---

### TÌNH HUỐNG B29: Thiết kế Mô hình Chấm điểm Tín dụng Động (Dynamic Credit Scoring Engine)
- **Bối cảnh tình huống:**  
  Ngân hàng muốn tự động tăng hạn mức thẻ tín dụng (Credit Limit Bump) cho khách hàng tốt hoặc giảm hạn mức/khóa thẻ đối với khách hàng có dấu hiệu suy giảm khả năng trả nợ theo chu kỳ đánh giá 6 tháng một lần mà không cần con người can thiệp thủ công. Hãy đặc tả các nhóm dữ liệu đầu vào (Features) và thuật toán ra quyết định cho Hệ thống Chấm điểm Tín dụng Động.
- **Mục tiêu đánh giá:**  
  - Năng lực tư duy ứng dụng Dữ liệu lớn (Big Data) và Trí tuệ Nhân tạo / Học máy (AI/ML) trong quản trị rủi ro tín dụng ngân hàng.
  - Khả năng phối hợp giữa ITBA và Data Scientist / Risk Modelers.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Chỉ nhìn vào mỗi số dư tài khoản hiện tại; không tính đến các yếu tố hành vi chi tiêu và lịch sử thanh toán nợ.  
  - *Đạt yêu cầu:* Kết hợp giữa lịch sử trả nợ thẻ tín dụng và dòng tiền thu nhập đổ về hàng tháng.  
  - *Xuất sắc (Model Answer):*
    1. **Thiết kế 4 nhóm Chỉ số Dữ liệu Đầu vào (Feature Engineering):**
       - *Nhóm 1 - Lịch sử Trả nợ (Repayment Behavior - Trọng số 40%):* Tỷ lệ trả nợ đúng hạn, số lần trả số tiền tối thiểu (Minimum Payment), số ngày quá hạn (Days Past Due - DPD).
       - *Nhóm 2 - Tỷ lệ Tận dụng Hạn mức (Credit Utilization Ratio - CUR - Trọng số 25%):* Tỷ lệ dư nợ / Hạn mức tối đa. Nếu khách hàng thường xuyên quẹt kịch khung 100% hạn mức ngay đầu kỳ -> Dấu hiệu khát vốn rủi ro cao. Tỷ lệ vàng tối ưu là 30% - 50%.
       - *Nhóm 3 - Dòng tiền Tài khoản Thanh toán (Cash Flow Inflow - Trọng số 20%):* Tổng dòng tiền ghi có đều đặn hàng tháng (Lương hoặc doanh thu kinh doanh), biến động số dư bình quân ngày.
       - *Nhóm 4 - Dữ liệu Hành vi Chi tiêu (Spending Pattern - Trọng số 15%):* Danh mục chi tiêu (Chi tiêu giáo dục, y tế, siêu thị vs Rút tiền mặt tại ATM, nạp tiền vào web cờ bạc, ví điện tử).
    2. **Đặc tả Thuật toán Ra quyết định tự động (Automated Policy Matrix):**
       - *Điểm tín dụng nội bộ (Internal Score từ 300 đến 850):*
         + `Score >= 750 & Không nợ xấu CIC & CUR ổn định`: Hệ thống tự động phê duyệt tăng 30% - 50% hạn mức thẻ. Gửi thông báo OTT chúc mừng và cho khách hàng quyền bấm "Chấp nhận" hoặc "Giữ nguyên hạn mức cũ".
         + `550 <= Score < 750`: Giữ nguyên hạn mức hiện tại.
         + `Score < 500 HOẶC có nợ quá hạn > 30 ngày (Nhóm 2 CIC)`: Hệ thống tự động khóa chiều quẹt thẻ phát sinh thêm, chỉ cho phép thanh toán trả nợ (Block Card for Purchase).

---

### TÌNH HUỐNG B30: Kế hoạch Chuyển đổi Dự phòng khi Thảm họa (Disaster Recovery & Business Continuity Plan) cho Kênh Thanh toán Ngân hàng
- **Bối cảnh tình huống:**  
  Hệ sinh thái thanh toán trực tuyến của ngân hàng đang vận hành tại Trung tâm Dữ liệu Chính (Data Center - DC tại Hà Nội). Bất ngờ, một vụ hỏa hoạn nghiêm trọng xảy ra làm toàn bộ hệ thống máy chủ tại DC bị mất điện và ngừng hoạt động hoàn toàn. Ngân hàng có một Trung tâm Dữ liệu Dự phòng (Disaster Recovery Site - DR tại TP. Hồ Chí Minh). Là một ITBA cấp cao tham gia thiết kế kế hoạch ứng phó thảm họa (BCP), bạn cần chuẩn bị những tài liệu kỹ thuật nghiệp vụ gì để đảm bảo quá trình chuyển đổi (Failover) sang DR thành công và đạt mục tiêu: RPO = 0 (Không mất dữ liệu giao dịch) và RTO < 15 phút (Khôi phục hệ thống trong vòng 15 phút)?
- **Mục tiêu đánh giá:**  
  - Hiểu biết toàn diện về tính sẵn sàng cao (High Availability), kiến trúc Active-Active / Active-Passive trong ngân hàng.
  - Nắm vững 2 chỉ số sống còn của hệ thống tài chính: **RPO (Recovery Point Objective)** và **RTO (Recovery Time Objective)**.
- **Tiêu chí đánh giá:**  
  - *Chưa đạt:* Không hiểu RPO/RTO là gì; nghĩ rằng khi có cháy thì đợi sửa chữa máy chủ tại chỗ xong mới bật lại.  
  - *Đạt yêu cầu:* Nêu được vai trò của trung tâm DR; biết rằng dữ liệu phải được đồng bộ liên tục giữa 2 trung tâm dữ liệu.  
  - *Xuất sắc (Model Answer):*
    1. **Chiến lược Đồng bộ Dữ liệu đảm bảo RPO = 0 (Zero Data Loss):**
       - Cơ sở dữ liệu giao dịch tài chính (Core Banking, Payment DB) bắt buộc phải cấu hình cơ chế **Đồng bộ dữ liệu hai chiều tức thời (Synchronous Database Replication / Zero-lag Storage Mirroring)** qua đường truyền cáp quang chuyên dụng giữa DC Hà Nội và DR TP.HCM. Một giao dịch chỉ được coi là thành công khi đã được ghi nhận trên cả ổ cứng của DC và DR. Do đó khi DC sập, dữ liệu tại DR đã có đủ 100% bản ghi giao dịch (RPO = 0).
    2. **Quy trình Kỹ thuật Chuyển đổi Dự phòng (Failover Runbook) đảm bảo RTO < 15 phút:**
       - *Phút 0 - 3 (Phát hiện & Kích hoạt Thảm họa):* Hệ thống giám sát tự động (Automated Monitoring / Heartbeat) phát hiện mất tín hiệu hoàn toàn từ DC Hà Nội; gửi cảnh báo đỏ khẩn cấp tới Ban Chỉ đạo Ứng phó Khẩn cấp.
       - *Phút 3 - 6 (Chuyển đổi Hạ tầng Mạng & DNS):* Kích hoạt chuyển đổi định tuyến Global Server Load Balancing (GSLB) và DNS: Toàn bộ lưu lượng truy cập từ Internet Banking, Mobile Banking và kết nối cổng NAPAS, Visa/Mastercard được trỏ tự động sang địa chỉ IP của DR Site tại TP.HCM.
       - *Phút 6 - 10 (Nâng cấp Database DR sang vai trò Primary):* Chuyển trạng thái Database tại DR từ `Standby/Read-only` sang `Primary/Read-Write`.
       - *Phút 10 - 13 (Kiểm tra Smoke Test tự động):* Chạy bộ kịch bản kiểm thử tự động (Automated Smoke Test): Thực hiện 1 giao dịch chuyển tiền nội bộ mẫu và 1 giao dịch truy vấn số dư để đảm bảo hệ thống hạch toán bình thường.
       - *Phút 14 - 15 (Mở cổng Kênh số cho Khách hàng):* Mở lại cổng truy cập cho người dùng. Khách hàng tiếp tục giao dịch bình thường mà không bị mất mát bất kỳ thông tin số dư nào.
    3. **Bộ Tài liệu mà ITBA cần chuẩn bị sẵn trước đó:**
       - *Tài liệu 1:* **DR Execution Runbook** (Chi tiết từng bước thao tác, ai là người bấm nút, lệnh thực thi, thời gian kỳ vọng).
       - *Tài liệu 2:* **Data Reconciliation Plan** (Kế hoạch đối soát dữ liệu sau thảm họa).
       - *Tài liệu 3:* **Communication Matrix** (Kịch bản thông báo khách hàng và báo cáo khẩn cấp lên Ngân hàng Nhà nước).
