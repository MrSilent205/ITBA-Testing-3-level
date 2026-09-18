/**
 * MODULE ĐỒNG BỘ KẾT QUẢ VỚI GOOGLE SHEETS & LƯU TRỮ DỰ PHÒNG
 */

// =========================================================================
// CẤU HÌNH HARDCODE GOOGLE APPS SCRIPT WEB APP URL
// Dán URL Web App của bạn (có dạng https://script.google.com/macros/s/AKfycb.../exec) vào đây.
// Khi triển khai lên Vercel, link này sẽ được gọi tự động ngầm bên dưới cho mọi thí sinh.
// =========================================================================
const HARDCODED_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzXxjOmg41-2UOWPRl3InanWe7pzqg5mNF7tntAVLAVosTnrdCpdi0jFHXcgjFeRw/exec";

const STORAGE_KEY_WEBHOOK = "itba_google_sheet_webhook_url";
const STORAGE_KEY_HISTORY = "itba_test_history";

class GoogleSheetSync {
  constructor() {
    this.webhookUrl = HARDCODED_WEBHOOK_URL || localStorage.getItem(STORAGE_KEY_WEBHOOK) || "";
  }

  // Lấy URL hiện tại
  getWebhookUrl() {
    return HARDCODED_WEBHOOK_URL || this.webhookUrl;
  }

  // Cập nhật URL Webhook
  setWebhookUrl(url) {
    this.webhookUrl = url ? url.trim() : "";
    localStorage.setItem(STORAGE_KEY_WEBHOOK, this.webhookUrl);
  }

  // Lưu lịch sử làm bài vào LocalStorage
  saveLocalHistory(record) {
    try {
      const history = this.getLocalHistory();
      history.unshift(record);
      // Giới hạn lưu tối đa 50 bài thi gần nhất
      if (history.length > 50) history.pop();
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
    } catch (e) {
      console.warn("Không thể lưu lịch sử vào LocalStorage:", e);
    }
  }

  // Lấy danh sách lịch sử thi
  getLocalHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  /**
   * Gửi dữ liệu kết quả thi về Google Sheet
   * @param {Object} resultData 
   * @returns {Promise<{success: boolean, message: string}>}
   */
  async submitResult(resultData) {
    // 1. Luôn lưu vào LocalStorage dự phòng trước
    this.saveLocalHistory(resultData);

    // 2. Nếu chưa cấu hình Webhook URL
    if (!this.webhookUrl) {
      return {
        success: false,
        noUrl: true,
        message: "Chưa thiết lập URL Google Apps Script. Kết quả đã được lưu an toàn trên máy của bạn."
      };
    }

    // 3. Gửi tới Google Apps Script endpoint
    try {
      // Do Google Apps Script Web App trả về chuyển hướng (302 redirect),
      // chuẩn gửi tốt nhất không bị chặn CORS từ phía trình duyệt là mode: 'no-cors' với Content-Type text/plain
      await fetch(this.webhookUrl, {
        method: "POST",
        mode: "no-cors",
        cache: "no-cache",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(resultData)
      });

      return {
        success: true,
        message: "Dữ liệu kết quả đã được gửi lên Google Sheet thành công!"
      };
    } catch (err) {
      console.error("Lỗi gửi dữ liệu về Google Sheets:", err);
      return {
        success: false,
        message: "Không thể kết nối tới Google Sheet. Kết quả đã được sao lưu nội bộ trên máy."
      };
    }
  }

  /**
   * Xuất bài thi hiện tại ra định dạng CSV để tải về máy
   */
  exportToCSV(data) {
    const BOM = "\uFEFF"; // Để Excel hiển thị đúng tiếng Việt có dấu
    let csv = BOM + "THÔNG TIN BÀI THI ITBA JUNIOR\r\n";
    csv += `Họ và tên,${data.studentName}\r\n`;
    csv += `Mã lớp,${data.classCode}\r\n`;
    csv += `Thời gian nộp,${data.submittedAt}\r\n`;
    csv += `Tổng điểm,${data.score}/20\r\n`;
    csv += `Số câu đúng,${data.correctCount}/20 (${data.percentage}%)\r\n`;
    csv += `Rời tab / Nghi vấn chụp ảnh,${data.violationCount || 0} lần\r\n`;
    csv += `Thời gian làm bài,${data.duration}\r\n\r\n`;

    csv += "STT,Câu hỏi,Độ khó,Đáp án đã chọn,Đáp án đúng,Kết quả,Giải thích chi tiết\r\n";

    if (Array.isArray(data.questionResults)) {
      data.questionResults.forEach((q, idx) => {
        const cleanQuestion = `"${(q.question || '').replace(/"/g, '""')}"`;
        const cleanExplanation = `"${(q.explanation || '').replace(/"/g, '""')}"`;
        const isRight = q.userAnswer === q.correctAnswer ? "Đúng (+1)" : "Sai (0)";
        csv += `${idx + 1},${cleanQuestion},${q.levelLabel},${q.userAnswer || 'Bỏ trống'},${q.correctAnswer},${isRight},${cleanExplanation}\r\n`;
      });
    }

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Ket_Qua_ITBA_${data.studentName.replace(/\s+/g, '_')}_${data.classCode}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

// Khởi tạo instance toàn cục
window.sheetSync = new GoogleSheetSync();
