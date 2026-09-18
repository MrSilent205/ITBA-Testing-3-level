/**
 * NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM ITBA JUNIOR (60 CÂU)
 * Nguồn: bo_cau_hoi_phong_van_itba_junior.md
 * 
 * Phân bổ:
 * - Dễ (Easy): 21 câu (Câu 1-7, 21-27, 41-47)
 * - Khá (Medium): 21 câu (Câu 8-14, 28-34, 48-54)
 * - Khó (Hard): 18 câu (Câu 15-20, 35-40, 55-60)
 */

const QUESTION_BANK = [
  // ==========================================
  // PHẦN 1: CẤP ĐỘ 1 – NỀN TẢNG BA, KHƠI GỢI & TÀI LIỆU HÓA CƠ BẢN
  // ==========================================
  {
    id: 1,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "easy",
    levelLabel: "Dễ",
    topic: "SDLC & Vai trò BA",
    question: "Trong vòng đời phát triển phần mềm (SDLC), vai trò trọng tâm của một Business Analyst (BA) là gì?",
    options: {
      A: "Viết mã nguồn (code) và kiểm thử đơn vị (Unit Test) cho các tính năng hệ thống",
      B: "Làm cầu nối giữa các bên liên quan (Stakeholders) và đội ngũ kỹ thuật để làm rõ và chuyển giao yêu cầu",
      C: "Trực tiếp thiết kế kiến trúc hạ tầng mạng, server và cơ sở dữ liệu vật lý",
      D: "Quản lý ngân sách dự án và chịu trách nhiệm pháp lý trước khách hàng"
    },
    correct: "B",
    explanation: "BA không phải là Developer (A) hay Solution/System Architect (C), cũng không kiêm nhiệm quản lý tài chính/pháp lý (D). Nhiệm vụ trọng tâm là hiểu nhu cầu nghiệp vụ, phân tích và làm cầu nối chuyển giao thành yêu cầu kỹ thuật cho Dev/QA."
  },
  {
    id: 2,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "easy",
    levelLabel: "Dễ",
    topic: "BACCM",
    question: "Mô hình Khái niệm Cốt lõi của Phân tích Nghiệp vụ (BACCM - Business Analysis Core Concept Model) theo chuẩn BABOK bao gồm 6 khái niệm nào sau đây?",
    options: {
      A: "Change, Need, Solution, Stakeholder, Value, Context",
      B: "Cost, Time, Scope, Quality, Risk, Resource",
      C: "Plan, Do, Check, Act, Monitor, Control",
      D: "Input, Process, Output, Feedback, Environment, System"
    },
    correct: "A",
    explanation: "BACCM quy định 6 khái niệm cốt lõi: Change (Thay đổi), Need (Nhu cầu), Solution (Giải pháp), Stakeholder (Bên liên quan), Value (Giá trị), Context (Bối cảnh)."
  },
  {
    id: 3,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Nhận diện Stakeholder",
    question: "Khi phân loại các bên liên quan theo Ma trận Quyền lực - Mức độ quan tâm (Power-Interest Grid), nhóm đối tượng có Quyền lực cao (High Power) và Mức độ quan tâm cao (High Interest) cần được quản lý theo chiến lược nào?",
    options: {
      A: "Chỉ cần giám sát tối thiểu (Monitor)",
      B: "Luôn giữ cho họ hài lòng (Keep Satisfied)",
      C: "Thường xuyên thông báo thông tin (Keep Informed)",
      D: "Quản lý chặt chẽ và tương tác thường xuyên (Manage Closely)"
    },
    correct: "D",
    explanation: "Trong Power-Interest Grid, góc High Power - High Interest là những nhân sự chủ chốt (Key Stakeholders) cần chiến lược \"Manage Closely\" để đảm bảo dự án không gặp rào cản."
  },
  {
    id: 4,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Kỹ thuật khơi gợi yêu cầu",
    question: "Kỹ thuật nào sau đây thích hợp nhất khi BA muốn tìm hiểu thực tế cách người dùng vận hành công việc hàng ngày trong môi trường làm việc thực tế của họ?",
    options: {
      A: "Khảo sát bằng bảng hỏi (Survey/Questionnaire)",
      B: "Quan sát thực tế (Job Shadowing / Observation)",
      C: "Phỏng vấn qua điện thoại (Phone Interview)",
      D: "Đọc tài liệu quy trình cũ (Document Analysis)"
    },
    correct: "B",
    explanation: "Observation (Quan sát công việc thực tế / Job shadowing) giúp BA thấy rõ thao tác, vướng mắc thực tế mà người dùng đôi khi không thể diễn đạt đầy đủ qua lời nói hoặc bảng hỏi."
  },
  {
    id: 5,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "easy",
    levelLabel: "Dễ",
    topic: "User Story & Tiêu chí chấp nhận",
    question: "Mẫu cấu trúc chuẩn phổ biến nhất của một User Story là gì?",
    options: {
      A: "If [Điều kiện] Then [Hành động] Else [Kết quả]",
      B: "As a [Vai trò], I want [Mong muốn/Hành động], So that [Lợi ích/Giá trị]",
      C: "Given [Ngữ cảnh], When [Sự kiện], Then [Kết quả]",
      D: "System shall [Hành động] because [Lý do]"
    },
    correct: "B",
    explanation: "Cấu trúc kinh điển của User Story do Mike Cohn và Ron Jeffries đề xuất: As a <Role>, I want <Goal/Action>, So that <Business Value>. Định dạng C là Gherkin dùng cho Acceptance Criteria."
  },
  {
    id: 6,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "easy",
    levelLabel: "Dễ",
    topic: "BPMN cơ bản",
    question: "Trong ký hiệu BPMN, cổng Exclusive Gateway (XOR) được sử dụng với mục đích chính là gì?",
    options: {
      A: "Tách luồng thành nhiều nhánh chạy song song cùng lúc",
      B: "Rẽ nhánh luồng quy trình dựa trên một điều kiện, chỉ có duy nhất một nhánh được thực thi",
      C: "Đồng bộ hóa nhiều luồng xử lý trước khi sang bước tiếp theo",
      D: "Kích hoạt một sự kiện ngắt quãng theo thời gian (Timer Event)"
    },
    correct: "B",
    explanation: "Exclusive Gateway (XOR) đánh giá các điều kiện và chỉ cho phép đi theo duy nhất 1 đường rẽ (Mutually Exclusive). Nếu muốn đi nhiều đường cùng lúc ta dùng Parallel Gateway (AND) hoặc Inclusive Gateway (OR)."
  },
  {
    id: 7,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Wireframe cơ bản",
    question: "Wireframe mức độ thấp (Low-fidelity Wireframe) được tạo ra nhằm mục đích chủ yếu nào?",
    options: {
      A: "Thể hiện bảng màu chính xác, font chữ chi tiết và hình ảnh thương hiệu sản phẩm",
      B: "Thử nghiệm hiệu năng tải trang và thời gian phản hồi của máy chủ",
      C: "Phác thảo nhanh cấu trúc, bố cục nội dung và luồng điều hướng cơ bản của giao diện",
      D: "Xuất mã nguồn HTML/CSS sẵn sàng chuyển giao cho lập trình viên Front-end"
    },
    correct: "C",
    explanation: "Low-fi Wireframe là bản phác thảo cấu trúc giao diện thô sơ, tập trung vào sắp xếp luồng và thành phần chính, bỏ qua màu sắc, hiệu ứng đồ họa chi tiết (vốn thuộc về Hi-fi Mockup)."
  },
  {
    id: 8,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "medium",
    levelLabel: "Khá",
    topic: "Kỹ thuật khơi gợi - Workshop",
    question: "Trong một buổi Workshop thu thập yêu cầu có sự tham gia của nhiều phòng ban đang có ý kiến trái chiều, BA với vai trò là người điều phối (Facilitator) nên xử lý như thế nào để đảm bảo hiệu quả?",
    options: {
      A: "Bỏ qua các ý kiến bất đồng và tự quyết định giải pháp theo kinh nghiệm cá nhân",
      B: "Lắng nghe người có chức vụ cao nhất trong phòng họp và lấy đó làm yêu cầu cuối cùng",
      C: "Xác định rõ mục tiêu buổi họp, ghi nhận các điểm bất đồng vào danh sách cần làm rõ (Parking Lot) và dẫn dắt thảo luận xoay quanh giá trị cốt lõi của bài toán",
      D: "Dừng buổi họp ngay lập tức và yêu cầu các bên tự thống nhất qua email trước khi họp lại"
    },
    correct: "C",
    explanation: "BA giữ vai trò Facilitator trung lập. Không được áp đặt ý kiến cá nhân (A), không thiên vị cấp bậc nếu không hợp lý về nghiệp vụ (B). Cần dùng Parking Lot để giữ nhịp buổi họp và hướng tới mục tiêu chung."
  },
  {
    id: 9,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "medium",
    levelLabel: "Khá",
    topic: "Functional Decomposition Diagram - FDD",
    question: "Sơ đồ phân rã chức năng (FDD) mang lại lợi ích lớn nhất nào cho BA và nhóm phát triển trong giai đoạn đầu dự án?",
    options: {
      A: "Thể hiện thứ tự tuần tự theo thời gian và logic luồng dữ liệu giữa các module",
      B: "Chia nhỏ phạm vi tổng thể của hệ thống thành các chức năng và tính năng nhỏ hơn, giúp bao quát toàn bộ scope và tránh bỏ sót",
      C: "Xác định rõ bảng cơ sở dữ liệu và các khóa ngoại cần liên kết",
      D: "Đo lường chính xác tốc độ thực thi của CPU đối với từng tác vụ"
    },
    correct: "B",
    explanation: "FDD (Functional Decomposition Diagram) phân rã hệ thống theo dạng cây từ lớn xuống bé (System -> Module -> Feature -> Sub-feature), giúp nắm bắt toàn cảnh bức tranh chức năng mà không phụ thuộc vào thứ tự thực thi theo thời gian."
  },
  {
    id: 10,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "medium",
    levelLabel: "Khá",
    topic: "Acceptance Criteria & Gherkin",
    question: "Tiêu chí chấp nhận (Acceptance Criteria) viết theo định dạng Gherkin chuẩn Given - When - Then có ý nghĩa tương ứng là:",
    options: {
      A: "Given: Hành động của người dùng | When: Bối cảnh ban đầu | Then: Thông báo lỗi",
      B: "Given: Tiền điều kiện/Bối cảnh ban đầu | When: Hành động/Sự kiện xảy ra | Then: Kết quả kỳ vọng của hệ thống",
      C: "Given: Kết quả đầu ra | When: Tác nhân kích hoạt | Then: Điều kiện tiên quyết",
      D: "Given: Lý do kinh doanh | When: Thời gian thực hiện | Then: Chi phí ước tính"
    },
    correct: "B",
    explanation: "Cú pháp Gherkin: Given (Thiết lập trạng thái ban đầu/preconditions), When (Hành động người dùng thực hiện), Then (Kết quả phản hồi của hệ thống)."
  },
  {
    id: 11,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "medium",
    levelLabel: "Khá",
    topic: "Ưu tiên hóa yêu cầu - MoSCoW",
    question: "Một dự án thương mại điện tử sắp tới ngày ra mắt phiên bản đầu tiên (MVP) trong vòng 3 tuần. Tính năng \"Thanh toán bằng thẻ quốc tế (Credit Card)\" được xác định là bắt buộc để phát sinh doanh thu, trong khi tính năng \"Tích điểm đổi quà\" có thể bổ sung ở đợt cập nhật tiếp theo. Theo phương pháp MoSCoW, hai tính năng này lần lượt xếp vào nhóm nào?",
    options: {
      A: "Must have và Should have",
      B: "Must have và Could have",
      C: "Should have và Won't have",
      D: "Must have và Won't have (this time)"
    },
    correct: "B",
    explanation: "\"Must have\" là tính năng sống còn để hệ thống hoạt động và kinh doanh được. \"Could have\" là tính năng tiện ích, có thì tốt nhưng không có vẫn vận hành được (như tích điểm đổi quà ở đợt ra mắt đầu)."
  },
  {
    id: 12,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "medium",
    levelLabel: "Khá",
    topic: "Validation vs Verification",
    question: "Sự khác biệt cốt lõi giữa Validation (Xác minh tính đúng đắn với nhu cầu) và Verification (Thẩm định sự phù hợp với đặc tả) trong quản lý yêu cầu là gì?",
    options: {
      A: "Verification trả lời câu hỏi: \"Chúng ta có xây dựng đúng sản phẩm không?\" (Are we building the right product?), còn Validation trả lời: \"Chúng ta có xây dựng sản phẩm đúng cách không?\" (Are we building the product right?)",
      B: "Verification tập trung vào việc sản phẩm đáp ứng đúng nhu cầu nghiệp vụ của người dùng, còn Validation kiểm tra xem tài liệu có lỗi chính tả hay không",
      C: "Validation trả lời câu hỏi: \"Chúng ta có xây dựng đúng sản phẩm cần thiết không?\" (Are we building the right product?), còn Verification trả lời: \"Chúng ta có xây dựng sản phẩm đúng theo đặc tả thiết kế không?\" (Are we building the product right?)",
      D: "Hai khái niệm này hoàn toàn tương đương và có thể thay thế cho nhau trong mọi quy trình"
    },
    correct: "C",
    explanation: "Định nghĩa chuẩn công nghệ phần mềm: Validation: \"Are we building the right product?\" (Đảm bảo đúng cái khách hàng cần). Verification: \"Are we building the product right?\" (Đảm bảo sản phẩm khớp đặc tả kỹ thuật)."
  },
  {
    id: 13,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "medium",
    levelLabel: "Khá",
    topic: "Tài liệu BRD",
    question: "Tài liệu Yêu cầu Kinh doanh (BRD - Business Requirement Document) khác biệt cơ bản nhất với SRS (Software Requirements Specification) ở điểm nào?",
    options: {
      A: "BRD tập trung vào bài toán kinh doanh, mục tiêu và phạm vi tổng quát của doanh nghiệp (\"What\" & \"Why\"); còn SRS chi tiết hóa các yêu cầu chức năng, phi chức năng và hành vi kỹ thuật của phần mềm (\"How the system behaves\")",
      B: "BRD do Lập trình viên trưởng viết, còn SRS do Khách hàng viết",
      C: "BRD chỉ chứa sơ đồ cơ sở dữ liệu, còn SRS chỉ chứa giao diện người dùng",
      D: "BRD được tạo ra sau khi hệ thống đã hoàn thành việc triển khai vào sản xuất"
    },
    correct: "A",
    explanation: "BRD định hướng kinh doanh cấp cao (High-level business perspective), trả lời Tại sao cần làm và Cần đạt được cái gì. SRS hướng tới đội ngũ kỹ thuật, quy định chi tiết phần mềm phải xử lý như thế nào."
  },
  {
    id: 14,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "medium",
    levelLabel: "Khá",
    topic: "Problem Solving - 5 Whys & Fishbone",
    question: "Khi sử dụng Sơ đồ Xương cá (Ishikawa Diagram) kết hợp kỹ thuật 5 Whys để phân tích sự cố: \"Tỷ lệ đơn hàng bị hủy do sai địa chỉ giao hàng tăng cao đột biến\", BA nên phân loại các nguyên nhân theo các nhóm chuẩn nào phổ biến nhất trong dịch vụ phần mềm?",
    options: {
      A: "Hardware, Software, Firmware, Middleware",
      B: "Con người (People), Quy trình (Process), Hệ thống/Công nghệ (Technology), Dữ liệu/Môi trường (Data/Environment)",
      C: "Đầu tư (Capital), Thu hồi (Revenue), Lãi ròng (Net Profit), Chi phí phát sinh (Cost)",
      D: "Lập trình (Coding), Kiểm thử (Testing), Triển khai (Deploy), Vận hành (Ops)"
    },
    correct: "B",
    explanation: "Trong phân tích dịch vụ và phần mềm, mô hình con người - quy trình - công nghệ - dữ liệu/môi trường (People, Process, Technology, Data/Environment) là khung chuẩn để tìm nguyên nhân gốc rễ (Root Cause Analysis)."
  },
  {
    id: 15,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "hard",
    levelLabel: "Khó",
    topic: "BACCM - Ứng dụng thực tiễn",
    question: "Một ngân hàng quyết định chuyển đổi hệ thống Core Banking sang nền tảng đám mây (Cloud). Nhóm người dùng lớn tuổi phàn nàn rằng ứng dụng di động mới quá khó sử dụng và thường xuyên gặp lỗi kết nối. Theo BACCM, yếu tố \"thói quen sử dụng điện thoại của người lớn tuổi\" và \"hạ tầng mạng internet không ổn định ở vùng nông thôn\" thuộc về thành tố cốt lõi nào?",
    options: {
      A: "Need (Nhu cầu)",
      B: "Solution (Giải pháp)",
      C: "Context (Bối cảnh/Môi trường xung quanh)",
      D: "Change (Sự thay đổi)"
    },
    correct: "C",
    explanation: "\"Context\" là môi trường bên ngoài, văn hóa, thói quen của người dùng và điều kiện hạ tầng viễn thông tác động lên sự thành bại của giải pháp, nằm ngoài bản thân phần mềm."
  },
  {
    id: 16,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "hard",
    levelLabel: "Khó",
    topic: "Kỹ thuật phân tích & INVEST",
    question: "Một User Story được viết như sau: \"Là một Quản trị viên, tôi muốn hệ thống tự động đồng bộ tất cả đơn hàng, xuất báo cáo tài chính cuối tháng, gửi hóa đơn điện tử cho 10.000 khách hàng và lưu trữ lịch sử trong 5 năm để phục vụ kiểm toán.\" User Story này vi phạm nghiêm trọng nhất tiêu chí nào trong nguyên tắc INVEST?",
    options: {
      A: "Independent (Độc lập) và Small (Đủ nhỏ)",
      B: "Negotiable (Có thể thương lượng)",
      C: "Valuable (Mang lại giá trị)",
      D: "Testable (Có thể kiểm thử được)"
    },
    correct: "A",
    explanation: "Câu này gộp quá nhiều tác vụ lớn (đồng bộ đơn hàng, báo cáo tháng, gửi hóa đơn, lưu trữ kiểm toán). Nó vi phạm tính Small (quá to thành Epic) và Independent (nhiều chức năng dính chùm, không thể bàn giao độc lập)."
  },
  {
    id: 17,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "hard",
    levelLabel: "Khó",
    topic: "BPMN - Phân biệt ký hiệu",
    question: "Trong sơ đồ BPMN, sự khác biệt giữa Pool và Lane là gì?",
    options: {
      A: "Pool đại diện cho các bước trong quy trình, còn Lane đại diện cho các điều kiện rẽ nhánh",
      B: "Pool đại diện cho một tổ chức, một thực thể kinh doanh hoặc một hệ thống độc lập (Participant); còn Lane là sự phân chia bên trong Pool để phân định vai trò, phòng ban hoặc trách nhiệm cụ thể",
      C: "Pool chỉ dùng cho luồng dữ liệu, còn Lane chỉ dùng cho luồng thông báo lỗi",
      D: "Một sơ đồ BPMN chỉ được phép có 1 Pool và tối đa 2 Lane"
    },
    correct: "B",
    explanation: "Pool đại diện cho một ranh giới thực thể (thường có tương tác thông qua Message Flow). Lane phân chia vai trò bên trong Pool (thực hiện Sequence Flow)."
  },
  {
    id: 18,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "hard",
    levelLabel: "Khó",
    topic: "WBS & Scope Creep",
    question: "Khi xây dựng WBS (Work Breakdown Structure) cho một dự án làm ứng dụng tích điểm, khách hàng liên tục yêu cầu thêm tính năng \"Chơi mini game trúng thưởng\" dù tính năng này không có trong thỏa thuận ban đầu. Để kiểm soát Scope Creep (phình phạm vi), hành động đầu tiên BA cần thực hiện là:",
    options: {
      A: "Lập tức từ chối và thông báo khách hàng không có quyền yêu cầu thêm",
      B: "Âm thầm ghi nhận và yêu cầu đội Dev làm ngoài giờ để chiều lòng khách hàng",
      C: "Đối chiếu lại với WBS và Scope Baseline đã ký duyệt, phân tích tác động (thời gian, chi phí, nguồn lực) và kích hoạt quy trình Quản lý Yêu cầu Thay đổi (Change Request)",
      D: "Xóa bớt một tính năng cốt lõi khác để bù thời gian làm tính năng mini game"
    },
    correct: "C",
    explanation: "Khi có yêu cầu phát sinh ngoài phạm vi đã ký duyệt (Baseline), BA chuyên nghiệp phải thực hiện Impact Analysis và đưa qua quy trình Change Request để bảo vệ tiến độ và nguồn lực của team."
  },
  {
    id: 19,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "hard",
    levelLabel: "Khó",
    topic: "Flowchart vs BPMN",
    question: "Khi nào BA nên ưu tiên sử dụng BPMN 2.0 thay vì sơ đồ Flowchart truyền thống?",
    options: {
      A: "Khi chỉ cần giải thích nhanh logic tuần tự đơn giản cho người không chuyên về IT",
      B: "Khi cần mô hình hóa quy trình nghiệp vụ phức tạp với sự tương tác giữa nhiều hệ thống, đối tác bên ngoài, quy định rõ ràng về luồng thông điệp (Message Flow) và khả năng chuyển đổi trực tiếp sang thực thi tự động (BPM engines)",
      C: "Khi khách hàng không đồng ý cài đặt các phần mềm vẽ sơ đồ chuyên dụng",
      D: "Khi dự án áp dụng mô hình phát triển phần mềm Thác nước (Waterfall)"
    },
    correct: "B",
    explanation: "Flowchart chỉ có các khối cơ bản (Action, Decision), thiếu chuẩn hóa về tin nhắn liên thực thể, sự kiện thời gian, xử lý ngoại lệ hay tích hợp trực tiếp vào Workflow Engine như BPMN 2.0."
  },
  {
    id: 20,
    section: 1,
    sectionName: "Cấp độ 1: Nền tảng BA, Khơi gợi & Tài liệu hóa",
    level: "hard",
    levelLabel: "Khó",
    topic: "Problem Solving - Design Thinking",
    question: "Trong quy trình Design Thinking gồm 5 bước: Empathize (Thấu cảm) -> Define (Xác định) -> Ideate (Lên ý tưởng) -> Prototype (Làm mẫu) -> Test (Kiểm thử), việc BA tiến hành phỏng vấn sâu 20 tài xế xe ôm công nghệ để hiểu cảm xúc và sự ức chế khi ứng dụng bị ngắt cuốc nằm ở giai đoạn nào?",
    options: {
      A: "Define",
      B: "Ideate",
      C: "Empathize",
      D: "Prototype"
    },
    correct: "C",
    explanation: "Empathize (Thấu cảm) là bước trực tiếp gặp gỡ, phỏng vấn, quan sát để hiểu nỗi đau (pain points) và trải nghiệm cảm xúc của người dùng thực tế."
  },

  // ==========================================
  // PHẦN 2: CẤP ĐỘ 2 – PHÂN TÍCH CHUYÊN SÂU, UML, AGILE & QUẢN LÝ YÊU CẦU
  // ==========================================
  {
    id: 21,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Yêu cầu phi chức năng - NFRs",
    question: "Yêu cầu nào sau đây là một ví dụ điển hình về Yêu cầu phi chức năng (Non-Functional Requirement - NFR)?",
    options: {
      A: "Người dùng có thể lọc danh sách sản phẩm theo mức giá từ thấp đến cao",
      B: "Hệ thống phải hỗ trợ tối thiểu 5.000 người dùng đồng thời (CCU) với thời gian phản hồi API dưới 1,5 giây",
      C: "Khách hàng có thể nhấn nút \"Thêm vào giỏ hàng\" từ màn hình chi tiết sản phẩm",
      D: "Quản trị viên có quyền khóa tài khoản của người dùng vi phạm chính sách"
    },
    correct: "B",
    explanation: "NFR (Non-Functional Requirement) quy định tiêu chuẩn chất lượng của hệ thống (Hiệu năng, chịu tải, bảo mật, thời gian phản hồi) chứ không phải hành vi nghiệp vụ cụ thể (A, C, D là Functional Requirements)."
  },
  {
    id: 22,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Use Case Diagram",
    question: "Trong sơ đồ Use Case (UML), một Actor đại diện cho điều gì?",
    options: {
      A: "Một bảng dữ liệu nằm trong cơ sở dữ liệu",
      B: "Một giao diện hiển thị trên màn hình điện thoại",
      C: "Một vai trò của con người, thiết bị phần cứng hoặc hệ thống bên ngoài tương tác với hệ thống đang xét",
      D: "Một đoạn mã nguồn thực thi tác vụ nền (background job)"
    },
    correct: "C",
    explanation: "Trong UML Use Case Diagram, Actor đại diện cho bất kỳ thực thể bên ngoài nào tương tác với hệ thống (người dùng, hệ thống bên thứ 3, thiết bị IoT). Actor không phải thành phần bên trong phần mềm."
  },
  {
    id: 23,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Mockup & Prototype",
    question: "Điểm khác biệt lớn nhất giữa Mockup và Clickable Prototype là gì?",
    options: {
      A: "Mockup có khả năng tương tác bấm chuyển màn hình, còn Prototype chỉ là ảnh tĩnh",
      B: "Mockup là thiết kế tĩnh thể hiện giao diện chi tiết (màu sắc, typography, hình ảnh), còn Prototype bổ sung tính tương tác và mô phỏng luồng hoạt động thực tế của ứng dụng",
      C: "Mockup chỉ vẽ bằng bút chì, còn Prototype bắt buộc phải viết mã code React",
      D: "Mockup dành cho Developer đọc, còn Prototype chỉ dành cho Tester"
    },
    correct: "B",
    explanation: "Mockup là bản vẽ tĩnh chi tiết về UI. Clickable Prototype bổ sung tương tác liên kết giữa các màn hình, mô phỏng trải nghiệm người dùng thực tế."
  },
  {
    id: 24,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "easy",
    levelLabel: "Dễ",
    topic: "RBAC - Role-Based Access Control",
    question: "Mô hình Phân quyền Dựa trên Vai trò (RBAC) hoạt động theo nguyên lý nào?",
    options: {
      A: "Cấp trực tiếp từng quyền hạn riêng lẻ cho từng người dùng cụ thể mà không qua trung gian",
      B: "Nhóm các quyền hạn (Permissions) vào các Vai trò (Roles), sau đó gán các Vai trò này cho Người dùng (Users)",
      C: "Phân quyền dựa trên độ tuổi và số năm công tác của nhân viên",
      D: "Bất kỳ ai đăng nhập vào hệ thống đều có toàn quyền quản trị"
    },
    correct: "B",
    explanation: "Nguyên lý cốt lõi của RBAC: User -> Role -> Permission. Giúp việc quản trị phân quyền trở nên linh hoạt, có tổ chức và dễ mở rộng khi nhân sự thay đổi."
  },
  {
    id: 25,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Khái niệm Agile/Scrum",
    question: "Trong mô hình Scrum, cuộc họp nào được tổ chức vào cuối Sprint để đội ngũ nhìn nhận lại quy trình làm việc, tìm ra điểm làm tốt và điểm cần cải tiến cho Sprint tiếp theo?",
    options: {
      A: "Daily Standup",
      B: "Sprint Planning",
      C: "Sprint Review",
      D: "Sprint Retrospective"
    },
    correct: "D",
    explanation: "Sprint Retrospective (Cải tiến quy trình) là cuộc họp nội bộ cuối Sprint để team đánh giá: Cái gì làm tốt? Cái gì chưa tốt? Cần cải tiến điều gì ở Sprint sau? (Khác với Sprint Review là demo sản phẩm cho stakeholder)."
  },
  {
    id: 26,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Use Case - Luồng sự kiện",
    question: "Trong bản mô tả chi tiết Use Case (Use Case Specification), Alternative Flow (Luồng thay thế) được định nghĩa là:",
    options: {
      A: "Luồng lý tưởng nhất, nơi mọi việc diễn ra hoàn hảo không có bất kỳ lỗi nào",
      B: "Luồng phát sinh khi hệ thống bị sập nguồn hoặc mất kết nối mạng hoàn toàn",
      C: "Một nhánh rẽ hợp lệ khác giúp người dùng đạt được mục tiêu theo cách khác so với luồng chính",
      D: "Danh sách các bảng cơ sở dữ liệu bị ảnh hưởng"
    },
    correct: "C",
    explanation: "Alternate Flow là luồng nhánh, người dùng vẫn đạt được mục tiêu thành công nhưng qua các bước khác luồng chính (Happy path). Luồng lỗi làm hỏng mục tiêu là Exception Flow."
  },
  {
    id: 27,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Quản lý Rủi ro",
    question: "Ma trận Đánh giá Rủi ro (Risk Matrix) thường được xây dựng dựa trên sự kết hợp của hai yếu tố nào?",
    options: {
      A: "Thời gian bắt đầu (Start Time) và Thời gian kết thúc (End Time)",
      B: "Xác suất xảy ra (Likelihood/Probability) và Mức độ ảnh hưởng (Impact/Severity)",
      C: "Chi phí phần cứng (Hardware Cost) và Chi phí phần mềm (Software Cost)",
      D: "Số lượng lập trình viên (Developer Count) và Số lượng kiểm thử viên (Tester Count)"
    },
    correct: "B",
    explanation: "Risk Matrix luôn được đo lường dựa trên 2 trục: Mức độ khả năng xảy ra (Probability/Likelihood) và Mức độ nghiêm trọng của hậu quả (Impact/Severity)."
  },
  {
    id: 28,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "medium",
    levelLabel: "Khá",
    topic: "BPMN Nâng cao - Cổng song song",
    question: "Trong quy trình xử lý đơn hàng: Sau khi khách hàng thanh toán thành công, hệ thống cần đồng thời thực hiện 2 việc: (1) Trừ số lượng tồn kho trong kho vận và (2) Gửi email hóa đơn cho khách. Sau khi cả hai việc trên hoàn tất thì đơn hàng mới chuyển sang trạng thái \"Sẵn sàng giao\". Cổng logic nào trong BPMN phải được sử dụng?",
    options: {
      A: "Exclusive Gateway (XOR)",
      B: "Parallel Gateway (AND)",
      C: "Inclusive Gateway (OR)",
      D: "Event-based Gateway"
    },
    correct: "B",
    explanation: "Parallel Gateway (AND) dùng khi cần kích hoạt đồng thời nhiều nhánh công việc và chỉ tiếp tục khi TẤT CẢ các nhánh song song đó đều hoàn tất."
  },
  {
    id: 29,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "medium",
    levelLabel: "Khá",
    topic: "Use Case Relationship - Include vs Extend",
    question: "Trong Use Case Diagram:\n- Quan hệ giữa \"Đăng nhập hệ thống\" và \"Xem thông tin số dư tài khoản\"\n- Quan hệ giữa \"Áp mã giảm giá voucher\" và \"Thanh toán đơn hàng\"\nĐược mô hình hóa lần lượt bằng các mối quan hệ nào?",
    options: {
      A: "<<include>> và <<extend>>",
      B: "<<extend>> và <<include>>",
      C: "<<generalization>> và <<include>>",
      D: "<<extend>> và <<generalization>>"
    },
    correct: "A",
    explanation: "Để xem số dư tài khoản, hệ thống BẮT BUỘC phải qua bước Đăng nhập (<<include>>). Hành động \"Áp mã giảm giá\" là một tùy chọn mở rộng có điều kiện trong lúc thanh toán (<<extend>>)."
  },
  {
    id: 30,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "medium",
    levelLabel: "Khá",
    topic: "Activity Diagram",
    question: "Trong Activity Diagram, ký hiệu một thanh ngang dày màu đen (Synchronization Bar) nhận vào 2 mũi tên luồng điều khiển và đưa ra 1 mũi tên duy nhất tiếp tục thực hiện được gọi là gì, và nó có ý nghĩa gì?",
    options: {
      A: "Fork Node: Tách 1 luồng thành nhiều luồng chạy độc lập",
      B: "Join Node: Đồng bộ hóa, đợi tất cả các nhánh đi vào hoàn thành trước khi chuyển sang bước kế tiếp",
      C: "Decision Node: Chọn 1 trong 2 hướng đi dựa trên điều kiện guard condition",
      D: "Merge Node: Gộp nhiều nhánh luồng mà không cần đồng bộ hóa"
    },
    correct: "B",
    explanation: "Join Node (thanh đồng bộ) chờ tất cả các luồng song song đi vào trước khi cho phép luồng tiếp theo bắt đầu. Ngược lại với Fork Node (1 vào nhiều ra)."
  },
  {
    id: 31,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "medium",
    levelLabel: "Khá",
    topic: "Agile - Backlog Refinement & DoR",
    question: "\"Definition of Ready\" (DoR) của một User Story trong Scrum có ý nghĩa quan trọng nhất là gì?",
    options: {
      A: "Xác nhận rằng tính năng đã được kiểm thử xong và sẵn sàng deploy lên môi trường Production",
      B: "Tiêu chí thống nhất giữa PO/BA và Team phát triển, đảm bảo Story đã đủ rõ ràng, có tiêu chí chấp nhận, đủ thông tin để ước lượng và đưa vào Sprint Backlog",
      C: "Thời điểm khách hàng ký biên bản nghiệm thu thanh toán cho đội dự án",
      D: "Trạng thái mã nguồn đã được merge vào nhánh chính (main branch)"
    },
    correct: "B",
    explanation: "Definition of Ready (DoR) là tấm vé kiểm soát chất lượng đầu vào của Sprint, đảm bảo Developer và QA không phải tốn thời gian đoán mò một Story mù mờ, thiếu tiêu chí chấp nhận."
  },
  {
    id: 32,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "medium",
    levelLabel: "Khá",
    topic: "Traceability Matrix - RTM",
    question: "Mục đích cốt lõi của việc BA duy trì Ma trận Truy vết Yêu cầu (Requirements Traceability Matrix - RTM) trong suốt vòng đời dự án là:",
    options: {
      A: "Tính toán tiền lương thưởng theo hiệu suất cho từng lập trình viên",
      B: "Đảm bảo theo dõi được nguồn gốc của từng yêu cầu từ mục tiêu nghiệp vụ -> SRS -> Use Case/User Story -> Test Case, giúp đánh giá phạm vi ảnh hưởng khi có thay đổi và tránh sót chức năng",
      C: "Thay thế hoàn toàn việc viết tài liệu SRS và User Story",
      D: "Tự động chuyển đổi tài liệu văn bản thành mã nguồn lập trình"
    },
    correct: "B",
    explanation: "Traceability Matrix (RTM) tạo ra mối liên kết xuyên suốt hai chiều (Bi-directional traceability), giúp kiểm soát phạm vi, tránh \"tính năng mồ côi\" không rõ nguồn gốc và phục vụ đắc lực cho Impact Analysis."
  },
  {
    id: 33,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "medium",
    levelLabel: "Khá",
    topic: "Change Request - Phân tích tác động",
    question: "Khi nhận được một Yêu cầu Thay đổi (Change Request - CR) từ phía khách hàng giữa một dự án phần mềm có thời hạn cố định (Fixed-date), BA cần phân tích tác động (Impact Analysis) dựa trên \"Tam giác Quản trị Dự án\" (Triple Constraint) gồm 3 yếu tố cốt lõi nào?",
    options: {
      A: "Con người, Công nghệ, Quy trình",
      B: "Phạm vi (Scope), Thời gian (Time/Schedule), Chi phí/Nguồn lực (Cost/Budget)",
      C: "Giao diện (UI), Trải nghiệm (UX), Hiệu năng (Performance)",
      D: "Lập trình (Code), Kiểm thử (Test), Triển khai (Deploy)"
    },
    correct: "B",
    explanation: "Tam giác Quản trị Dự án kinh điển gồm: Scope (Phạm vi), Time (Thời gian), Cost/Budget (Chi phí/Nguồn lực). Thay đổi 1 đỉnh sẽ ảnh hưởng đến 2 đỉnh còn lại."
  },
  {
    id: 34,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "medium",
    levelLabel: "Khá",
    topic: "Kỹ năng điều phối cuộc họp & Công cụ AI",
    question: "Khi BA chủ trì một cuộc họp thu thập yêu cầu trực tuyến kéo dài 2 tiếng với nhiều stakeholder cấp cao, phương pháp nào kết hợp công cụ AI là tối ưu nhất để tránh bỏ sót thông tin và giữ nhịp thảo luận hiệu quả?",
    options: {
      A: "Không cần ghi chép gì, chỉ tập trung tranh luận và yêu cầu mọi người tự nhớ",
      B: "Gửi trước Agenda và mục tiêu buổi họp; sử dụng AI meeting assistant (như Fireflies, Otter) để ghi âm, chuyển text và tóm tắt action items; dành 10 phút cuối để chốt lại biên bản tóm tắt",
      C: "Để AI tự động trả lời thay cho BA trong toàn bộ thời gian diễn ra cuộc họp",
      D: "Yêu cầu lập trình viên tham gia gõ biên bản cuộc họp từng chữ một"
    },
    correct: "B",
    explanation: "Sự kết hợp giữa kỹ năng con người (gửi agenda, chốt action items) và công nghệ AI (transcription, automated minutes) giúp BA tăng năng suất tối đa và tránh tranh cãi về sau."
  },
  {
    id: 35,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "hard",
    levelLabel: "Khó",
    topic: "NFRs - Định lượng hóa yêu cầu",
    question: "Khách hàng đưa ra một yêu cầu phi chức năng: \"Hệ thống bán vé máy bay trực tuyến phải chạy thật mượt mà, bảo mật cao và dễ dùng.\" Với tư cách là một ITBA, bạn cần viết lại yêu cầu này vào tài liệu SRS như thế nào để đảm bảo tính Testable (Có thể kiểm thử được)?",
    options: {
      A: "\"Hệ thống cần mua máy chủ cấu hình mạnh nhất có thể để tăng tốc độ và bảo mật\"",
      B: "\"Hệ thống phải đạt thời gian tải trang < 2 giây với 10.000 CCU; mã hóa toàn bộ dữ liệu thẻ thanh toán theo chuẩn PCI-DSS; 90% người dùng thử nghiệm hoàn tất đặt vé dưới 3 phút mà không cần hỗ trợ\"",
      C: "\"Hệ thống phải chạy nhanh hơn hệ thống của đối thủ cạnh tranh và không bao giờ bị hacker tấn công\"",
      D: "\"Hệ thống sẽ giao diện đẹp theo chuẩn Material Design và không có lỗi giật lag\""
    },
    correct: "B",
    explanation: "NFR phải cụ thể, định lượng được bằng các chỉ số đo lường chính xác (S.M.A.R.T: Response time < 2s, 10.000 CCU, chuẩn bảo mật PCI-DSS, 90% hoàn tất đặt vé). Các đáp án A, C, D đều mang tính cảm tính, không đo lường được."
  },
  {
    id: 36,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "hard",
    levelLabel: "Khó",
    topic: "BPMN Nâng cao - Xử lý ngoại lệ",
    question: "Trong BPMN 2.0, khi một Subprocess (Quy trình con) đang diễn ra mà xuất hiện một sự kiện hủy giao dịch bất ngờ từ phía đối tác ngân hàng (Error Event), ký hiệu nào gắn trên đường biên (Boundary Event) của Subprocess để ngắt ngay lập tức quy trình con và kích hoạt luồng xử lý lỗi?",
    options: {
      A: "Non-interrupting Boundary Timer Event",
      B: "Interrupting Boundary Error Event (Vòng tròn nét đôi kèm hình tia chớp)",
      C: "Message Start Event",
      D: "Link Intermediate Event"
    },
    correct: "B",
    explanation: "Boundary Error Event (dạng Interrupting) được gắn trên viền Subprocess để bắt ngoại lệ nghiêm trọng và chuyển hướng luồng sang nhánh xử lý sự cố ngay lập tức."
  },
  {
    id: 37,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "hard",
    levelLabel: "Khó",
    topic: "RBAC - Matrix phân quyền phức tạp",
    question: "Một hệ thống quản lý bệnh viện có yêu cầu: Bác sĩ được xem hồ sơ bệnh án của tất cả bệnh nhân nhưng chỉ được chỉnh sửa đơn thuốc của những bệnh nhân do mình trực tiếp phụ trách điều trị. Để mô hình hóa yêu cầu này trong tài liệu SRS, giải pháp tốt nhất của ITBA là:",
    options: {
      A: "Tạo ra 2 vai trò: \"Bác sĩ toàn quyền\" và \"Bác sĩ không có quyền\"",
      B: "Kết hợp giữa RBAC (Role-Based Access Control) cho quyền truy cập cơ bản (View/Edit) và ABAC (Attribute-Based Access Control) hoặc Business Rules dựa trên thuộc tính Doctor_ID == Assigned_Doctor_ID",
      C: "Trao quyền chỉnh sửa toàn bộ đơn thuốc cho Bác sĩ và nhắc nhở bằng văn bản hành chính không được sửa nhầm",
      D: "Chuyển quyền kê đơn thuốc sang cho nhân viên IT phụ trách hệ thống"
    },
    correct: "B",
    explanation: "RBAC chỉ phân biệt được vai trò (Bác sĩ được quyền Sửa đơn thuốc), nhưng để kiểm tra Bác sĩ đó có phụ trách bệnh nhân này không thì cần kết hợp điều kiện dữ liệu (Data-level security / Attribute-based rules)."
  },
  {
    id: 38,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "hard",
    levelLabel: "Khó",
    topic: "Use Case Exception Flow vs Alternate Flow",
    question: "Khi viết Use Case Specification cho tính năng \"Rút tiền tại cây ATM\", kịch bản nào sau đây thuộc về Exception Flow (Luồng ngoại lệ làm mục tiêu chính thất bại) thay vì Alternate Flow?",
    options: {
      A: "Người dùng chọn rút số tiền khác so với các nút gợi ý nhanh có sẵn trên màn hình",
      B: "Người dùng chọn in biên lai giấy thay vì chỉ xem số dư trên màn hình",
      C: "Người dùng nhập sai mã PIN liên tiếp 3 lần, thẻ bị nuốt và giao dịch bị hủy bỏ hoàn toàn",
      D: "Người dùng chọn rút tiền từ tài khoản tiết kiệm thay vì tài khoản thanh toán mặc định"
    },
    correct: "C",
    explanation: "Nhập sai mã PIN 3 lần dẫn tới việc thẻ bị khóa/nuốt và mục tiêu rút tiền KHÔNG đạt được. Đây chính là Exception Flow kinh điển. Các đáp án A, B, D người dùng vẫn rút được tiền thành công (Alternate Flow)."
  },
  {
    id: 39,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "hard",
    levelLabel: "Khó",
    topic: "Quản lý Yêu cầu - Baseline & Versioning",
    question: "Dự án đã thống nhất và chốt (sign-off) tài liệu SRS phiên bản 1.0 (Baseline). Sau đó, khách hàng đề xuất thay đổi luồng thanh toán từ 1 bước sang 2 bước xác thực OTP. Quy trình tài liệu hóa chuẩn của BA là gì?",
    options: {
      A: "Mở file SRS v1.0, ghi đè trực tiếp nội dung mới vào và gửi lại cho Dev mà không ghi chú gì",
      B: "Tạo tài liệu Change Request (CR), thực hiện Impact Analysis; khi CR được phê duyệt thì cập nhật SRS lên phiên bản mới (v1.1 hoặc v2.0), ghi rõ nhật ký thay đổi (Document Revision History) và gửi thông báo cho các bên liên quan",
      C: "Bỏ qua việc sửa tài liệu SRS vì tốn thời gian, chỉ nhắn tin riêng cho lập trình viên qua Slack/Zalo",
      D: "Tạo một tài liệu Word hoàn toàn mới đặt tên là SRS_Final_New_v2_chuan.docx và xóa phiên bản 1.0 đi"
    },
    correct: "B",
    explanation: "Khi tài liệu đã baseline, mọi thay đổi phải tuân thủ quản lý phiên bản (Versioning) có Revision History và phê duyệt qua Change Request để cả team cùng nắm bắt thông tin nhất quán."
  },
  {
    id: 40,
    section: 2,
    sectionName: "Cấp độ 2: Phân tích chuyên sâu, UML, Agile & Quản lý yêu cầu",
    level: "hard",
    levelLabel: "Khó",
    topic: "Agile - Quản lý Scope & Velocity",
    question: "Sprint 3 của đội ngũ phát triển có Velocity trung bình là 30 Story Points. Tại buổi Sprint Planning, Product Owner yêu cầu đưa vào Sprint các User Story có tổng số điểm lên tới 50 Story Points vì áp lực từ Ban Giám đốc. Với vai trò là BA hỗ trợ Scrum Team, bạn nên làm gì?",
    options: {
      A: "Ép đội Dev cam kết hoàn thành 50 điểm để vừa lòng cấp trên",
      B: "Phối hợp với PO rà soát độ ưu tiên của các User Story, bám sát năng lực thực tế (Velocity 30 điểm), chia nhỏ (split) các Story lớn và chỉ cam kết các Story ưu tiên cao nhất vừa vặn với 30 Story Points",
      C: "Bỏ qua các tiêu chí Acceptance Criteria để Dev code nhanh hơn cho kịp 50 điểm",
      D: "Yêu cầu hủy bỏ framework Scrum và quay về làm Waterfall"
    },
    correct: "B",
    explanation: "Velocity đại diện cho năng lực bền vững của team. Ép nhận quá tải (A) chỉ dẫn tới chất lượng kém và nợ kỹ thuật (Technical Debt). BA cần đóng vai trò tư vấn, hỗ trợ PO cắt tỉa Story dựa trên giá trị cốt lõi."
  },

  // ==========================================
  // PHẦN 3: CẤP ĐỘ 3 – KỸ THUẬT CÔNG NGHỆ, CƠ SỞ DỮ LIỆU, SQL, API & KIỂM THỬ
  // ==========================================
  {
    id: 41,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Khái niệm Cơ sở dữ liệu - Khóa chính & Khóa ngoại",
    question: "Trong cơ sở dữ liệu quan hệ (RDBMS), Khóa chính (Primary Key) có đặc tính nào sau đây?",
    options: {
      A: "Có thể chứa nhiều giá trị trùng lặp và chấp nhận giá trị rỗng (NULL)",
      B: "Là một hoặc một nhóm cột dùng để định danh duy nhất (Unique) mỗi bản ghi trong bảng và KHÔNG được chứa giá trị rỗng (NOT NULL)",
      C: "Dùng để kết nối dữ liệu sang bảng khác mà không cần kiểm tra tính duy nhất",
      D: "Chỉ được phép lưu trữ kiểu dữ liệu chuỗi ký tự (VARCHAR)"
    },
    correct: "B",
    explanation: "Khóa chính (Primary Key) bắt buộc phải duy nhất (Unique) trên mỗi bản ghi và tuyệt đối không được phép rỗng (NOT NULL) để bảo toàn tính toàn vẹn thực thể (Entity Integrity)."
  },
  {
    id: 42,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "easy",
    levelLabel: "Dễ",
    topic: "SQL Cơ bản - Mệnh đề WHERE",
    question: "Để lấy danh sách tất cả các khách hàng có trạng thái tài khoản là 'ACTIVE' từ bảng Customers, câu truy vấn SQL nào sau đây là chính xác?",
    options: {
      A: "GET ALL FROM Customers IF Status = 'ACTIVE';",
      B: "SELECT * FROM Customers WHERE Status = 'ACTIVE';",
      C: "FIND * IN Customers HAVING Status = 'ACTIVE';",
      D: "SEARCH Customers WHERE Status IS 'ACTIVE';"
    },
    correct: "B",
    explanation: "Cú pháp chuẩn của SQL: SELECT <columns> FROM <table> WHERE <conditions>;. Các từ khóa GET, FIND, SEARCH không phải là từ khóa chuẩn trích xuất dữ liệu của ANSI SQL."
  },
  {
    id: 43,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Tổng quan về RESTful API - HTTP Methods",
    question: "Trong kiến trúc RESTful API, phương thức HTTP nào thường được dùng để tạo mới một bản ghi tài nguyên trên máy chủ?",
    options: {
      A: "GET",
      B: "DELETE",
      C: "POST",
      D: "HEAD"
    },
    correct: "C",
    explanation: "Theo chuẩn REST: POST dùng để tạo mới tài nguyên (Create), GET dùng để đọc (Read), PUT/PATCH dùng để cập nhật (Update), và DELETE dùng để xóa (Delete)."
  },
  {
    id: 44,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Mã trạng thái HTTP - Status Codes",
    question: "Khi một yêu cầu API được gửi đi và máy chủ xử lý thành công trả về dữ liệu đúng như kỳ vọng, mã trạng thái HTTP (Status Code) nào sẽ được trả về?",
    options: {
      A: "200 OK",
      B: "400 Bad Request",
      C: "404 Not Found",
      D: "500 Internal Server Error"
    },
    correct: "A",
    explanation: "200 OK là mã thành công chuẩn cho các yêu cầu HTTP. 400 là lỗi client gửi sai format, 404 là không tìm thấy URL, 500 là lỗi máy chủ backend."
  },
  {
    id: 45,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Sơ đồ tuần tự - Sequence Diagram",
    question: "Trong Sequence Diagram (UML), đường thẳng đứng nét đứt biểu diễn sự tồn tại của một đối tượng theo thời gian được gọi là gì?",
    options: {
      A: "Actor",
      B: "Message",
      C: "Lifeline",
      D: "Activation Box"
    },
    correct: "C",
    explanation: "Lifeline (Đường sinh mệnh) là đường đứt nét thẳng đứng kéo dài xuống từ hộp đối tượng, thể hiện sự tồn tại theo tiến trình thời gian của đối tượng đó."
  },
  {
    id: 46,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Công cụ Postman",
    question: "Trong kiểm thử API bằng công cụ Postman, thành phần nào dùng để lưu trữ các giá trị có thể tái sử dụng nhiều lần giữa các request khác nhau (ví dụ: base_url, access_token)?",
    options: {
      A: "Collections Runner",
      B: "Environment Variables (Biến môi trường)",
      C: "Console Logs",
      D: "Mock Server"
    },
    correct: "B",
    explanation: "Environment Variables (Biến môi trường) trong Postman cho phép lưu trữ và chuyển đổi linh hoạt các biến dùng chung như URL môi trường (Dev, UAT, Prod) hoặc token xác thực mà không phải sửa tay từng request."
  },
  {
    id: 47,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "easy",
    levelLabel: "Dễ",
    topic: "Kỹ thuật kiểm thử - UAT",
    question: "Kiểm thử chấp nhận người dùng (User Acceptance Testing - UAT) được thực hiện với mục tiêu chính là gì?",
    options: {
      A: "Kiểm tra xem từng đoạn code và hàm nội bộ của lập trình viên có chạy đúng cú pháp không",
      B: "Kiểm tra xem người dùng thực tế và đại diện doanh nghiệp có chấp nhận giải pháp và hệ thống có đáp ứng đúng nhu cầu nghiệp vụ trước khi đưa vào sử dụng chính thức hay không",
      C: "Đo lường tốc độ đọc ghi đĩa cứng của hệ điều hành",
      D: "Kiểm tra tính tương thích của cáp mạng và phần cứng máy chủ"
    },
    correct: "B",
    explanation: "UAT (User Acceptance Testing) là chốt chặn cuối cùng do người dùng/khách hàng thực hiện để xác nhận phần mềm có giải quyết đúng bài toán nghiệp vụ trong môi trường thực tế hay không."
  },
  {
    id: 48,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "medium",
    levelLabel: "Khá",
    topic: "SQL - Phân biệt INNER JOIN và LEFT JOIN",
    question: "Cho hai bảng: Orders (Đơn hàng) và Customers (Khách hàng). Câu lệnh: `Orders LEFT JOIN Customers ON Orders.CustomerID = Customers.CustomerID` sẽ trả về kết quả như thế nào?",
    options: {
      A: "Chỉ trả về những đơn hàng có CustomerID khớp với dữ liệu có trong bảng Customers",
      B: "Trả về tất cả các bản ghi từ bảng Customers, bản ghi nào không có đơn hàng thì điền NULL",
      C: "Trả về tất cả các bản ghi từ bảng Orders, ngay cả khi CustomerID của đơn hàng đó không tồn tại trong bảng Customers (các cột tương ứng của Customers sẽ mang giá trị NULL)",
      D: "Chỉ trả về các bản ghi bị lỗi trùng lặp khóa chính"
    },
    correct: "C",
    explanation: "LEFT JOIN giữ lại toàn bộ các dòng của bảng bên trái (Orders), bất kể bảng bên phải (Customers) có dữ liệu khớp hay không. Những dòng không khớp sẽ có giá trị NULL ở các cột của bảng bên phải."
  },
  {
    id: 49,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "medium",
    levelLabel: "Khá",
    topic: "SQL Nâng cao - GROUP BY & HAVING",
    question: "Sự khác biệt cốt lõi giữa mệnh đề WHERE và mệnh đề HAVING trong câu lệnh SQL là gì?",
    options: {
      A: "WHERE dùng để lọc các nhóm sau khi tổng hợp dữ liệu, còn HAVING dùng để lọc từng dòng trước khi nhóm",
      B: "WHERE được dùng để lọc từng bản ghi (dòng) trước khi gom nhóm, còn HAVING được dùng để lọc kết quả của các hàm tổng hợp (Aggregate functions như COUNT(), SUM(), AVG()) sau khi gom nhóm bằng GROUP BY",
      C: "WHERE chỉ dùng cho số nguyên, còn HAVING chỉ dùng cho chuỗi ký tự",
      D: "Hai mệnh đề này có thể dùng hoán đổi vị trí cho nhau mà không làm thay đổi kết quả"
    },
    correct: "B",
    explanation: "WHERE lọc các dòng dữ liệu thô ban đầu trước khi tính toán gom nhóm. Khi đã dùng GROUP BY và các hàm tổng hợp như COUNT(), SUM(), muốn lọc điều kiện trên kết quả tính toán bắt buộc phải dùng HAVING."
  },
  {
    id: 50,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "medium",
    levelLabel: "Khá",
    topic: "ERD - Mối quan hệ Nhiều - Nhiều (Many-to-Many)",
    question: "Trong thiết kế cơ sở dữ liệu cho hệ thống Đăng ký học phần: \"Một Sinh viên có thể đăng ký nhiều Môn học, và một Môn học có thể có nhiều Sinh viên theo học\". Khi chuyển từ sơ đồ ERD khái niệm sang cơ sở dữ liệu vật lý quan hệ, mối quan hệ Nhiều - Nhiều này được giải quyết như thế nào?",
    options: {
      A: "Thêm trực tiếp danh sách mảng ID môn học ngăn cách bằng dấu phẩy vào một cột của bảng Sinh viên",
      B: "Tạo một bảng trung gian (Junction/Associative Table, ví dụ Enrollments) chứa hai khóa ngoại liên kết tới bảng Sinh viên và bảng Môn học",
      C: "Nhân đôi toàn bộ bảng Sinh viên tương ứng với số môn học",
      D: "RDBMS tự động xử lý mà không cần thay đổi cấu trúc bảng"
    },
    correct: "B",
    explanation: "Trong RDBMS, mối quan hệ N-N không thể nối trực tiếp bằng khóa ngoại đơn thuần mà bắt buộc phải tách ra thông qua một bảng trung gian (Junction Table) chuyển thành hai mối quan hệ 1-N."
  },
  {
    id: 51,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "medium",
    levelLabel: "Khá",
    topic: "HTTP Status Codes - Phân loại mã lỗi",
    question: "Một người dùng cố gắng truy cập vào trang Báo cáo Doanh thu dành riêng cho Giám đốc tài chính bằng tài khoản của một Nhân viên Bán hàng thông thường. Hệ thống đã xác thực danh tính thành công (đã đăng nhập) nhưng người này không có quyền truy cập tài nguyên đó. API nên trả về mã lỗi HTTP nào là chuẩn xác nhất theo thiết kế RESTful?",
    options: {
      A: "400 Bad Request",
      B: "401 Unauthorized",
      C: "403 Forbidden",
      D: "404 Not Found"
    },
    correct: "C",
    explanation: "401 Unauthorized nghĩa là người dùng chưa xác thực danh tính (chưa đăng nhập/token hết hạn). Nhưng ở đây đã đăng nhập rồi mà không đủ quyền hạn (Permission/Role) thì chuẩn RESTful bắt buộc phải trả về 403 Forbidden."
  },
  {
    id: 52,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "medium",
    levelLabel: "Khá",
    topic: "Sequence Diagram - Khung tương tác Alt & Opt",
    question: "Trong Sequence Diagram (UML), khi BA muốn mô tả một kịch bản rẽ nhánh có điều kiện (tương đương với If-Else trong lập trình - ví dụ: Nếu số dư đủ thì trừ tiền, ngược lại báo lỗi số dư không đủ), khung tương tác (Combined Fragment) nào được sử dụng?",
    options: {
      A: "opt (Option)",
      B: "loop (Lặp)",
      C: "alt (Alternative)",
      D: "par (Parallel)"
    },
    correct: "C",
    explanation: "Khung alt (Alternatives) chia thành các ngăn điều kiện tương ứng với If - Else. Trong khi đó, opt chỉ dùng cho kịch bản tùy chọn đơn lẻ (If không có Else)."
  },
  {
    id: 53,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "medium",
    levelLabel: "Khá",
    topic: "Tài liệu SFS - Software Functional Specification",
    question: "Tài liệu Đặc tả Chức năng Phần mềm (SFS) của một ITBA viết cho tính năng \"Đăng ký thành viên\" cần chứa các thông tin kỹ thuật nghiệp vụ chi tiết nào sau đây?",
    options: {
      A: "Chỉ cần hình ảnh vẽ tay giao diện trang chủ",
      B: "Danh sách mã code Java/Python do ITBA tự viết sẵn cho Dev",
      C: "Chi tiết từ điển dữ liệu (Data Dictionary: Tên trường, Kiểu dữ liệu, Độ dài tối đa, Bắt buộc/Không, Regex validate), Quy tắc nghiệp vụ (Business Rules), Sơ đồ tuần tự tương tác API và Danh sách mã lỗi phản hồi",
      D: "Báo cáo phân tích doanh thu bán hàng của năm trước"
    },
    correct: "C",
    explanation: "SFS là tài liệu kỹ thuật chức năng chi tiết, cầu nối trực tiếp cho Dev lập trình. Phải có từ điển dữ liệu (kiểu, độ dài, validation regex), logic nghiệp vụ, API payload và mã lỗi chi tiết."
  },
  {
    id: 54,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "medium",
    levelLabel: "Khá",
    topic: "Regression Testing",
    question: "Kiểm thử hồi quy (Regression Testing) là hoạt động kiểm thử được thực hiện khi nào và nhằm mục đích gì?",
    options: {
      A: "Thực hiện khi bắt đầu dự án để kiểm tra tính khả thi của công nghệ",
      B: "Thực hiện sau khi hệ thống có sự thay đổi (sửa lỗi bug, thêm tính năng mới hoặc nâng cấp hệ thống) nhằm đảm bảo rằng các tính năng cũ đang hoạt động ổn định không bị ảnh hưởng hay sinh ra lỗi mới",
      C: "Thực hiện duy nhất một lần bởi khách hàng trước ngày nghiệm thu",
      D: "Chỉ dùng để kiểm tra độ chịu nhiệt của hệ thống máy chủ vật lý"
    },
    correct: "B",
    explanation: "Regression Testing (Kiểm thử hồi quy) là bước sống còn trong quy trình CI/CD và Agile, đảm bảo rằng việc sửa bug A hoặc ra mắt tính năng B không vô tình làm hỏng tính năng C đang chạy tốt từ trước."
  },
  {
    id: 55,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "hard",
    levelLabel: "Khó",
    topic: "SQL Nâng cao - Viết Query phân tích",
    question: "Cho bảng Orders(OrderID, CustomerID, OrderDate, TotalAmount). Để tìm ra danh sách các CustomerID có tổng chi tiêu (TotalAmount) trên 100.000.000 VNĐ trong năm 2026, câu truy vấn SQL nào sau đây là chính xác và tối ưu nhất?",
    options: {
      A: "SELECT CustomerID FROM Orders WHERE YEAR(OrderDate) = 2026 AND TotalAmount > 100000000;",
      B: "SELECT CustomerID, SUM(TotalAmount) AS TotalSpent FROM Orders WHERE OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01' GROUP BY CustomerID HAVING SUM(TotalAmount) > 100000000;",
      C: "SELECT CustomerID FROM Orders WHERE SUM(TotalAmount) > 100000000 GROUP BY CustomerID;",
      D: "SELECT CustomerID, COUNT(TotalAmount) FROM Orders HAVING TotalAmount > 100000000;"
    },
    correct: "B",
    explanation: "Để tính tổng tiền chi tiêu cần SUM(TotalAmount) đi kèm GROUP BY CustomerID và lọc tổng tiền bằng HAVING SUM(TotalAmount) > 100000000. Lọc thời gian theo dải ngày OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01' giúp tận dụng Index tốt hơn dùng hàm YEAR()."
  },
  {
    id: 56,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "hard",
    levelLabel: "Khó",
    topic: "Kiến trúc API & Webhook",
    question: "Khi thiết kế tích hợp cổng thanh toán (ví dụ: VNPay, Momo) cho website thương mại điện tử, tại sao ngoài việc chuyển hướng trình duyệt (Redirect URL) sau khi thanh toán, ITBA bắt buộc phải đặc tả cơ chế IPN (Instant Payment Notification / Webhook) từ máy chủ của Cổng thanh toán gọi trực tiếp sang máy chủ website?",
    options: {
      A: "Để cổng thanh toán tự động gửi email chúc mừng sinh nhật khách hàng",
      B: "Vì người dùng có thể tắt trình duyệt, mất mạng hoặc gặp sự cố ngay sau khi trừ tiền tại ngân hàng, khiến Redirect URL không được kích hoạt; Webhook (Server-to-Server) đảm bảo hệ thống nhận được kết quả giao dịch bất đồng bộ một cách an toàn và cập nhật trạng thái đơn hàng chính xác",
      C: "Để giảm tải CPU cho máy chủ thanh toán của ngân hàng",
      D: "Webhook là tùy chọn phụ, không có giá trị kỹ thuật đối với hệ thống thương mại điện tử"
    },
    correct: "B",
    explanation: "Trình duyệt người dùng là môi trường không đáng tin cậy (người dùng có thể tắt mạng, tắt tab ngay khi ngân hàng báo trừ tiền). Webhook gọi trực tiếp Server-to-Server đảm bảo hệ thống luôn nhận được trạng thái giao dịch kể cả khi người dùng đóng ứng dụng."
  },
  {
    id: 57,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "hard",
    levelLabel: "Khó",
    topic: "RESTful API Payload & Data Modeling",
    question: "Một ITBA đang thiết kế tài liệu API cho tính năng cập nhật một phần thông tin cá nhân của người dùng (chỉ cập nhật số điện thoại và địa chỉ nhà mà không làm thay đổi các trường dữ liệu khác). Chuẩn thiết kế RESTful nào sau đây là phù hợp nhất?",
    options: {
      A: "Dùng phương thức GET với tham số truyền trên Query Param",
      B: "Dùng phương thức POST gửi lại toàn bộ thông tin người dùng",
      C: "Dùng phương thức PATCH tới endpoint /api/v1/users/{id} với request body JSON chỉ chứa hai trường cần thay đổi: {\"phone\": \"0912345678\", \"address\": \"123 Đường A\"}",
      D: "Dùng phương thức DELETE sau đó gọi phương thức PUT để tạo lại bản ghi"
    },
    correct: "C",
    explanation: "PATCH được thiết kế chuẩn cho việc cập nhật một phần (Partial Update) tài nguyên. PUT dùng để thay thế toàn bộ bản ghi (Idempotent Full Replace)."
  },
  {
    id: 58,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "hard",
    levelLabel: "Khó",
    topic: "Chuẩn hóa dữ liệu - Database Normalization",
    question: "Bảng dữ liệu ban đầu: Order_Details(OrderID, CustomerName, CustomerPhone, ProductID, ProductName, Quantity, UnitPrice). Bảng này đang vi phạm Dạng chuẩn 3 (3NF - Third Normal Form) chủ yếu vì lý do gì?",
    options: {
      A: "Không có khóa chính định danh dòng",
      B: "Tồn tại phụ thuộc bắc cầu (Transitive Dependency): CustomerPhone phụ thuộc vào CustomerName/CustomerID, và ProductName, UnitPrice phụ thuộc vào ProductID, thay vì chỉ phụ thuộc trực tiếp vào khóa chính của bảng đơn hàng",
      C: "Cột Quantity chứa giá trị số nguyên",
      D: "Tên bảng có chứa dấu gạch dưới _"
    },
    correct: "B",
    explanation: "Vi phạm 3NF do tồn tại Phụ thuộc bắc cầu (Transitive Dependency): Thông tin khách hàng (CustomerName, CustomerPhone) và thông tin sản phẩm (ProductName, UnitPrice) phụ thuộc vào ID riêng của chúng chứ không phụ thuộc trực tiếp vào Khóa chính của bảng chi tiết đơn hàng. Cần tách thành các bảng Customers, Products riêng."
  },
  {
    id: 59,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "hard",
    levelLabel: "Khó",
    topic: "Sequence Diagram - Asynchronous vs Synchronous",
    question: "Trong Sequence Diagram mô tả chức năng xuất hóa đơn điện tử hàng loạt cho 50.000 khách hàng: Sau khi Admin bấm \"Bắt đầu xuất\", hệ thống hiển thị thông báo \"Yêu cầu đã được tiếp nhận và đang xử lý ngầm trong hàng đợi (Queue)\". Hệ thống không bắt người dùng phải treo màn hình chờ suốt 30 phút. Kiểu thông điệp (Message) giữa Web Service và Message Queue Worker cần được biểu diễn bằng ký hiệu nào?",
    options: {
      A: "Mũi tên nét liền đầu tam giác đặc (Synchronous Call)",
      B: "Mũi tên nét liền đầu mở / hình que (Asynchronous Message)",
      C: "Mũi tên nét đứt quay ngược lại (Reply/Return Message)",
      D: "Đường tròn gạch chéo biểu diễn hủy bỏ"
    },
    correct: "B",
    explanation: "Gửi thông điệp bất đồng bộ (Asynchronous Message) biểu diễn bằng mũi tên nét liền có đầu mở (Open arrowhead), thể hiện việc bên gửi gửi tín hiệu vào Queue rồi tiếp tục làm việc khác mà không bị chặn (Non-blocking)."
  },
  {
    id: 60,
    section: 3,
    sectionName: "Cấp độ 3: Kỹ thuật công nghệ, CSDL, SQL, API & Kiểm thử",
    level: "hard",
    levelLabel: "Khó",
    topic: "Ứng dụng Prompting AI trong Kiểm thử & Phân tích",
    question: "Khi sử dụng AI (như ChatGPT, Claude) để hỗ trợ sinh Test Case từ tài liệu đặc tả yêu cầu, kỹ thuật prompting nào của ITBA sẽ mang lại bộ Test Case có độ bao phủ (Coverage) cao nhất và ít lỗi ngụy tạo (Hallucination)?",
    options: {
      A: "Đưa câu lệnh ngắn: \"Hãy viết test case cho chức năng đăng nhập\"",
      B: "Cung cấp đầy đủ ngữ cảnh dự án, dán chi tiết User Story cùng Acceptance Criteria; chỉ định rõ vai trò của AI là Senior QA Engineer; yêu cầu phân loại rõ Happy path, Negative flow, Boundary value analysis (BVA), Security/Edge cases và xuất kết quả theo cấu trúc bảng chuẩn (Test ID, Description, Preconditions, Steps, Test Data, Expected Result)",
      C: "Yêu cầu AI tự bịa ra các trường dữ liệu mà hệ thống chưa từng có",
      D: "Yêu cầu AI viết mã nguồn tự động hóa bằng ngôn ngữ máy học"
    },
    correct: "B",
    explanation: "Prompting hiệu quả (Role prompting + Context injection + Boundary constraint + Structured output) giúp mô hình AI bám sát yêu cầu nghiệp vụ, bao quát cả ca kiểm thử biên (BVA) và ca tiêu cực mà không bị ảo giác lan man."
  }
];

/**
 * Hàm lấy 20 câu hỏi ngẫu nhiên theo đúng tiêu chuẩn:
 * - 10 câu Dễ (lấy ngẫu nhiên từ 21 câu dễ)
 * - 5 câu Khá (lấy ngẫu nhiên từ 21 câu khá)
 * - 5 câu Khó (lấy ngẫu nhiên từ 18 câu khó)
 * - Xáo trộn ngẫu nhiên thứ tự 20 câu hỏi này
 */
function generateTestSet() {
  const easyQuestions = QUESTION_BANK.filter(q => q.level === 'easy');
  const mediumQuestions = QUESTION_BANK.filter(q => q.level === 'medium');
  const hardQuestions = QUESTION_BANK.filter(q => q.level === 'hard');

  // Hàm chọn ngẫu nhiên n phần tử từ một mảng
  function getRandomItems(arr, count) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  const selectedEasy = getRandomItems(easyQuestions, 10);
  const selectedMedium = getRandomItems(mediumQuestions, 5);
  const selectedHard = getRandomItems(hardQuestions, 5);

  // Gộp 20 câu
  const combined = [...selectedEasy, ...selectedMedium, ...selectedHard];

  // Xáo trộn hoàn toàn (Fisher-Yates) để các câu dễ, khá, khó xuất hiện ngẫu nhiên
  for (let i = combined.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }

  return combined;
}

// Export ra window nếu trên browser
if (typeof window !== 'undefined') {
  window.QUESTION_BANK = QUESTION_BANK;
  window.generateTestSet = generateTestSet;
}
