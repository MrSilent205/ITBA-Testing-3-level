/**
 * GOOGLE APPS SCRIPT CHO HỆ THỐNG THI TRẮC NGHIỆM ITBA JUNIOR (PHIÊN BẢN CẬP NHẬT)
 * 
 * HƯỚNG DẪN CẬP NHẬT TRÊN GOOGLE SHEETS:
 * 1. Mở Google Sheet hiện tại của bạn.
 * 2. Vào Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa toàn bộ mã cũ và dán đoạn mã này vào.
 * 4. Nhấn Lưu (Ctrl+S).
 * 5. Nhấn "Triển khai" (Deploy) > "Quản lý tùy chọn triển khai" (Manage deployments).
 * 6. Nhấn biểu tượng cây bút "Chỉnh sửa" (Edit) > Ở mục Phiên bản (Version) chọn "Phiên bản mới" (New version) > Nhấn "Triển khai" (Deploy).
 *    (Lưu ý: URL Web App không đổi, không cần nhập lại vào web thi).
 * 
 * TÍNH NĂNG TỰ ĐỘNG CỦA SCRIPT:
 * - Nếu sheet cũ đang có 11 cột (cột J là "Thời gian làm bài"), script sẽ TỰ ĐỘNG CHÈN cột 
 *   "Rời tab / Nghi vấn chụp ảnh" vào cột J mà không làm hỏng dữ liệu cũ của bạn!
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Khóa tránh xung đột khi nhiều người nộp bài cùng lúc

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    var headers = [
      "Thời gian nộp bài",
      "Họ và tên",
      "Mã lớp",
      "Điểm số (thang 20)",
      "Số câu đúng",
      "Tỷ lệ chính xác (%)",
      "Số câu Dễ đúng",
      "Số câu Khá đúng",
      "Số câu Khó đúng",
      "Rời tab / Nghi vấn chụp ảnh",
      "Thời gian làm bài",
      "Chi tiết bài thi"
    ];

    // 1. Nếu sheet còn trống -> Tạo toàn bộ dòng tiêu đề mới
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground("#4338ca");
      headerRange.setFontColor("#ffffff");
      headerRange.setFontWeight("bold");
      headerRange.setHorizontalAlignment("center");
      sheet.setFrozenRows(1);
    } else {
      // 2. Nếu sheet đã có dữ liệu phiên bản cũ (cột 10 là "Thời gian làm bài")
      // Tự động chèn cột "Rời tab / Nghi vấn chụp ảnh" vào trước cột "Thời gian làm bài"
      var col10Value = sheet.getRange(1, 10).getValue().toString().trim();
      if (col10Value === "Thời gian làm bài") {
        sheet.insertColumnBefore(10);
        var newColHeader = sheet.getRange(1, 10);
        newColHeader.setValue("Rời tab / Nghi vấn chụp ảnh");
        newColHeader.setBackground("#4338ca");
        newColHeader.setFontColor("#ffffff");
        newColHeader.setFontWeight("bold");
        newColHeader.setHorizontalAlignment("center");
      }
    }

    var data;
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter;
    }

    var timestamp = data.submittedAt || new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    var studentName = data.studentName || "Không tên";
    var classCode = data.classCode || "N/A";
    var score = data.score !== undefined ? data.score : 0;
    var correctCount = data.correctCount !== undefined ? data.correctCount : 0;
    var percentage = data.percentage !== undefined ? data.percentage + "%" : "0%";
    var easyCorrect = data.easyCorrect !== undefined ? data.easyCorrect + "/10" : "N/A";
    var mediumCorrect = data.mediumCorrect !== undefined ? data.mediumCorrect + "/5" : "N/A";
    var hardCorrect = data.hardCorrect !== undefined ? data.hardCorrect + "/5" : "N/A";
    var violations = data.violations || (data.violationCount !== undefined ? data.violationCount + " lần" : "0 lần");
    var duration = data.duration || "N/A";
    var details = data.details || "";

    sheet.appendRow([
      timestamp,
      studentName,
      classCode,
      score,
      correctCount + "/20",
      percentage,
      easyCorrect,
      mediumCorrect,
      hardCorrect,
      violations,
      duration,
      details
    ]);

    // Tự động căn lề giữa các cột điểm số, tỷ lệ, cảnh báo và thời gian
    var lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 4, 1, 8).setHorizontalAlignment("center");

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success", row: lastRow }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "active", message: "ITBA Testing API is ready." }))
    .setMimeType(ContentService.MimeType.JSON);
}
