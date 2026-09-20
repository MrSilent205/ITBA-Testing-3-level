/**
 * ỨNG DỤNG KIỂM TRA KIẾN THỨC ITBA JUNIOR
 * Logic điều khiển luồng làm bài, đồng hồ đếm ngược 60s/câu, tính điểm & đồng bộ Google Sheets
 */

(function () {
  // Trạng thái ứng dụng
  const state = {
    studentName: "",
    classCode: "",
    questions: [], // 20 câu hỏi được chọn
    currentIndex: 0,
    userAnswers: new Array(20).fill(null), // Lưu lựa chọn của thí sinh cho 20 câu
    questionTimer: 60, // Đếm ngược 60 giây mỗi câu
    timerId: null,
    totalSecondsElapsed: 0,
    totalTimerId: null,
    currentPayload: null,
    violationCount: 0, // Ghi nhận số lần rời tab / nghi vấn chụp ảnh
    isQuizActive: false, // Cờ trạng thái đang làm bài thi
    isCurrentlyBlurred: false, // Tránh đếm lặp cho cùng 1 lần rời màn hình
    heartbeatInterval: null,
    questionTimes: new Array(20).fill(0) // Lưu thời gian xử lý từng câu (giây) cho Sparkline
  };

  // DOM Elements
  const elements = {
    // Màn hình
    screenLogin: document.getElementById("screenLogin"),
    screenQuiz: document.getElementById("screenQuiz"),
    screenResult: document.getElementById("screenResult"),

    // Nút chuyển theme Sáng / Tối
    btnThemeToggle: document.getElementById("btnThemeToggle"),

    // Form đăng nhập
    formLogin: document.getElementById("formLogin"),
    inputName: document.getElementById("inputStudentName"),
    inputClass: document.getElementById("inputClassCode"),
    loginError: document.getElementById("loginError"),

    // Thông tin thí sinh trên Quiz
    displayCandidateName: document.getElementById("displayCandidateName"),
    displayCandidateClass: document.getElementById("displayCandidateClass"),
    candidateAvatar: document.getElementById("candidateAvatar"),

    // Đồng hồ & Tiến trình
    timerContainer: document.getElementById("timerContainer"),
    timerDigits: document.getElementById("timerDigits"),
    timerCircleProgress: document.getElementById("timerCircleProgress"),
    progressText: document.getElementById("progressText"),
    progressPercent: document.getElementById("progressPercent"),
    progressFill: document.getElementById("progressFill"),

    // Thẻ câu hỏi
    questionCard: document.getElementById("questionCard"),
    questionLevelBadge: document.getElementById("questionLevelBadge"),
    questionTopicTag: document.getElementById("questionTopicTag"),
    questionNumberPill: document.getElementById("questionNumberPill"),
    questionContent: document.getElementById("questionContent"),
    questionCodeSnippet: document.getElementById("questionCodeSnippet"),
    optionsContainer: document.getElementById("optionsContainer"),
    btnNextQuestion: document.getElementById("btnNextQuestion"),
    antiCopyToast: document.getElementById("antiCopyToast"),
    antiCopyToastMsg: document.getElementById("antiCopyToastMsg"),
    quizViolationBadge: document.getElementById("quizViolationBadge"),
    quizViolationBadgeText: document.getElementById("quizViolationBadgeText"),

    // Màn hình Kết quả
    resStudentName: document.getElementById("resStudentName"),
    resClassCode: document.getElementById("resClassCode"),
    resScoreNumber: document.getElementById("resScoreNumber"),
    scoreCircleBar: document.getElementById("scoreCircleBar"),
    resRankBadge: document.getElementById("resRankBadge"),
    resCorrectCount: document.getElementById("resCorrectCount"),
    resEasyCorrect: document.getElementById("resEasyCorrect"),
    resMediumCorrect: document.getElementById("resMediumCorrect"),
    resHardCorrect: document.getElementById("resHardCorrect"),
    resDuration: document.getElementById("resDuration"),
    resViolationCount: document.getElementById("resViolationCount"),
    syncStatusBox: document.getElementById("syncStatusBox"),
    sparklineBars: document.getElementById("sparklineBars"),
    sparklineAvgText: document.getElementById("sparklineAvgText"),
    reviewList: document.getElementById("reviewList"),
    btnExportCsv: document.getElementById("btnExportCsv"),
    btnRestartTest: document.getElementById("btnRestartTest"),

    // Màn che bảo mật & chống chụp ảnh màn hình
    screenPrivacyShield: document.getElementById("screenPrivacyShield"),
    shieldViolationCount: document.getElementById("shieldViolationCount"),
    btnResumeQuiz: document.getElementById("btnResumeQuiz"),

    // Modal Cài đặt Google Sheet (nếu có)
    btnOpenConfig: document.getElementById("btnOpenConfig"),
    btnCloseConfig: document.getElementById("btnCloseConfig"),
    modalConfig: document.getElementById("modalConfig"),
    inputWebhookUrl: document.getElementById("inputWebhookUrl"),
    btnSaveWebhook: document.getElementById("btnSaveWebhook"),
    webhookSaveNotice: document.getElementById("webhookSaveNotice"),
    btnCopyScriptCode: document.getElementById("btnCopyScriptCode"),
    sampleCodeBlock: document.getElementById("sampleCodeBlock")
  };

  let toastTimeout = null;

  // Hiển thị thông báo khi có hành vi copy hoặc thao tác bị cấm
  function showAntiCopyToast(message) {
    if (!elements.antiCopyToast) return;
    elements.antiCopyToastMsg.textContent = message || "Nội dung câu hỏi được bảo vệ chống sao chép trong quá trình làm bài!";
    elements.antiCopyToast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      elements.antiCopyToast.classList.remove("show");
    }, 2600);
  }

  // Khởi tạo ứng dụng
  function init() {
    initTheme();
    bindEvents();
    setupAntiCopyProtection();
    loadStoredSettings();
  }

  // Khởi tạo Theme Sáng / Tối
  function initTheme() {
    const saved = localStorage.getItem("itba_theme");
    if (saved === "dark" || (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.body.classList.add("dark-theme");
      document.documentElement.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
      document.documentElement.classList.remove("dark-theme");
    }

    if (elements.btnThemeToggle) {
      elements.btnThemeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-theme");
        document.documentElement.classList.toggle("dark-theme", isDark);
        localStorage.setItem("itba_theme", isDark ? "dark" : "light");
      });
    }
  }

  // Hàm ghi nhận vi phạm bảo mật tập trung
  function recordViolation(reason) {
    if (!state.isQuizActive) return;
    if (state.isCurrentlyBlurred) return; // Đã đang ở trạng thái che mờ, không đếm trùng

    state.isCurrentlyBlurred = true;
    state.violationCount++;

    console.warn(`[ITBA Security] Vi phạm phát hiện (#${state.violationCount}): ${reason}`);

    // Cập nhật huy hiệu cảnh báo trực tiếp ngay trên thanh bài thi
    if (elements.quizViolationBadge) {
      elements.quizViolationBadge.style.display = "inline-flex";
      if (elements.quizViolationBadgeText) {
        elements.quizViolationBadgeText.textContent = `Cảnh báo rời tab: ${state.violationCount} lần`;
      }
    }

    // Cập nhật số lần trên màn che bảo mật
    if (elements.shieldViolationCount) {
      elements.shieldViolationCount.textContent = `⚠️ Số lần ghi nhận rời màn hình: ${state.violationCount} lần`;
    }

    // Kích hoạt màn che bảo mật
    if (elements.screenPrivacyShield) {
      elements.screenPrivacyShield.classList.add("active");
    }

    // Làm mờ nội dung câu hỏi
    if (elements.questionCard) {
      elements.questionCard.classList.add("blurred-screen");
    }

    // Xóa clipboard nếu có hành vi chụp màn hình
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        navigator.clipboard.writeText("TÀI LIỆU BẢO MẬT: Nghiêm cấm sao chép hoặc chụp ảnh đề thi!").catch(() => {});
      } catch (e) {}
    }

    // Thông báo Toast cảnh báo
    showAntiCopyToast(reason || "Phát hiện rời khỏi màn hình bài thi!");
  }

  // Hàm quay lại bài thi
  function resumeFromBlur() {
    if (elements.screenPrivacyShield) {
      elements.screenPrivacyShield.classList.remove("active");
    }
    if (elements.questionCard) {
      elements.questionCard.classList.remove("blurred-screen");
    }
    setTimeout(() => {
      state.isCurrentlyBlurred = false;
    }, 400);
    showAntiCopyToast("Đã quay lại bài thi. Mọi hành vi rời màn hình đều được lưu vào kết quả!");
  }

  // Cấu hình tính năng chống sao chép và chống chụp màn hình
  function setupAntiCopyProtection() {
    // 1. Chặn chuột phải (contextmenu)
    document.addEventListener("contextmenu", (e) => {
      if (state.isQuizActive) {
        e.preventDefault();
        showAntiCopyToast("Thao tác chuột phải bị vô hiệu hóa để bảo mật đề thi!");
        return false;
      }
    });

    // 2. Chặn copy và cut
    document.addEventListener("copy", (e) => {
      if (state.isQuizActive) {
        e.preventDefault();
        showAntiCopyToast("Không được phép sao chép nội dung câu hỏi!");
        return false;
      }
    });

    document.addEventListener("cut", (e) => {
      if (state.isQuizActive) {
        e.preventDefault();
        showAntiCopyToast("Thao tác cắt bị vô hiệu hóa!");
        return false;
      }
    });

    // 3. Chặn chọn chữ (selectstart) và kéo thả (dragstart)
    if (elements.questionCard) {
      elements.questionCard.addEventListener("selectstart", (e) => {
        if (state.isQuizActive) e.preventDefault();
      });

      elements.questionCard.addEventListener("dragstart", (e) => {
        if (state.isQuizActive) e.preventDefault();
      });
    }

    // 4. Bắt các tổ hợp phím tắt chụp màn hình và phím cấm
    window.addEventListener("keydown", (e) => {
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      const key = e.key ? e.key.toLowerCase() : "";
      const code = e.code || "";

      // Nếu đang ở màn đăng nhập và người dùng test phím chụp
      if (!state.isQuizActive) {
        if (e.key === "PrintScreen" || code === "PrintScreen" || e.keyCode === 44 || (isCtrlOrMeta && e.shiftKey && (key === "s" || code === "KeyS"))) {
          showAntiCopyToast("ℹ️ Hệ thống bảo mật & chống rời tab sẽ tự động kích hoạt giám sát khi bạn nhấn Bắt đầu làm bài!");
        }
        return;
      }

      // 4.1. Chặn PrintScreen trên keydown
      if (e.key === "PrintScreen" || code === "PrintScreen" || e.keyCode === 44 || e.key === "Snapshot") {
        e.preventDefault();
        recordViolation("Phát hiện bấm phím chụp màn hình (PrintScreen)!");
        return false;
      }

      // 4.2. Chặn Snipping Tool: Win + Shift + S hoặc Ctrl + Shift + S hoặc Zalo (Ctrl + Alt + S)
      if ((isCtrlOrMeta && e.shiftKey && (key === "s" || code === "KeyS")) ||
          (isCtrlOrMeta && e.altKey && (key === "s" || code === "KeyS")) ||
          (e.metaKey && e.shiftKey && ["3", "4", "5"].includes(key))) {
        e.preventDefault();
        recordViolation("Phát hiện phím tắt chụp ảnh màn hình (Snipping Tool / Screenshot)!");
        return false;
      }

      // 4.3. Chặn Ctrl+C (Copy), Ctrl+A (Select All), Ctrl+X (Cut), Ctrl+U (View Source), Ctrl+S (Save), Ctrl+P (Print)
      if (isCtrlOrMeta && ["c", "a", "x", "u", "s", "p"].includes(key)) {
        e.preventDefault();
        showAntiCopyToast("Phím tắt sao chép bị vô hiệu hóa trong lúc thi!");
        return false;
      }

      // 4.4. Chặn F12 và Ctrl+Shift+I / J / C (Inspect Element)
      if (e.key === "F12" || (isCtrlOrMeta && e.shiftKey && ["i", "j", "c"].includes(key))) {
        e.preventDefault();
        showAntiCopyToast("Công cụ kiểm tra (Inspect) đã bị khóa!");
        return false;
      }
    });

    // Bắt PrintScreen trên keyup (phòng hờ driver bàn phím chỉ phát keyup)
    window.addEventListener("keyup", (e) => {
      if (!state.isQuizActive) return;
      if (e.key === "PrintScreen" || e.code === "PrintScreen" || e.keyCode === 44 || e.key === "Snapshot") {
        recordViolation("Phát hiện bấm phím chụp màn hình (PrintScreen)!");
      }
    });

    // 5. Bắt sự kiện chuyển tab (visibilitychange)
    document.addEventListener("visibilitychange", () => {
      if (state.isQuizActive) {
        if (document.hidden || document.visibilityState === "hidden") {
          recordViolation("Phát hiện chuyển sang tab hoặc ứng dụng khác!");
        } else {
          // Khi quay lại tab bài thi: nếu đang bị ghi nhận vi phạm, đảm bảo màn che luôn hiển thị
          if (state.isCurrentlyBlurred && elements.screenPrivacyShield) {
            elements.screenPrivacyShield.classList.add("active");
          }
        }
      }
    });

    // 6. Bắt sự kiện mất tiêu điểm cửa sổ (window.blur & window.focusout)
    window.addEventListener("blur", () => {
      if (state.isQuizActive) {
        recordViolation("Phát hiện cửa sổ bài thi bị mất tiêu điểm (chuyển cửa sổ / mở phần mềm khác)!");
      }
    });

    window.addEventListener("focus", () => {
      if (state.isQuizActive && state.isCurrentlyBlurred && elements.screenPrivacyShield) {
        elements.screenPrivacyShield.classList.add("active");
      }
    });

    window.addEventListener("focusout", () => {
      if (state.isQuizActive && !document.hasFocus()) {
        recordViolation("Cửa sổ bài thi bị mất tiêu điểm!");
      }
    });

    // 7. Nút tiếp tục thi trên màn che bảo mật
    if (elements.btnResumeQuiz) {
      elements.btnResumeQuiz.addEventListener("click", resumeFromBlur);
    }

    // Cho phép click vào màn che để tiếp tục
    if (elements.screenPrivacyShield) {
      elements.screenPrivacyShield.addEventListener("click", (e) => {
        if (e.target === elements.screenPrivacyShield) {
          resumeFromBlur();
        }
      });
    }
  }

  // Khởi động vòng kiểm tra mất tiêu điểm định kỳ (Heartbeat 200ms)
  function startHeartbeat() {
    clearInterval(state.heartbeatInterval);
    state.heartbeatInterval = setInterval(() => {
      if (state.isQuizActive) {
        // Nếu trình duyệt báo không có tiêu điểm hoặc tab bị ẩn
        if (!document.hasFocus() || document.hidden || document.visibilityState === "hidden") {
          recordViolation("Phát hiện mất tiêu điểm màn hình thi (chuyển tab hoặc mở ứng dụng khác)!");
        }
      }
    }, 200);
  }

  function stopHeartbeat() {
    clearInterval(state.heartbeatInterval);
  }

  // Tải cài đặt Webhook đã lưu
  function loadStoredSettings() {
    const savedUrl = window.sheetSync.getWebhookUrl();
    if (elements.inputWebhookUrl && savedUrl) {
      elements.inputWebhookUrl.value = savedUrl;
    }
  }

  // Gán sự kiện
  function bindEvents() {
    // Form nộp đăng nhập
    if (elements.formLogin) {
      elements.formLogin.addEventListener("submit", handleLoginSubmit);
    }

    // Nút "Câu tiếp theo"
    if (elements.btnNextQuestion) {
      elements.btnNextQuestion.addEventListener("click", () => {
        advanceQuestion(true); // advance thủ công
      });
    }

    // Nút xuất CSV
    if (elements.btnExportCsv) {
      elements.btnExportCsv.addEventListener("click", () => {
        if (state.currentPayload) {
          window.sheetSync.exportToCSV(state.currentPayload);
        }
      });
    }

    // Nút làm lại bài thi
    if (elements.btnRestartTest) {
      elements.btnRestartTest.addEventListener("click", restartTest);
    }

    // Modal cấu hình
    if (elements.btnOpenConfig) {
      elements.btnOpenConfig.addEventListener("click", () => {
        elements.modalConfig.classList.add("open");
      });
    }

    if (elements.btnCloseConfig) {
      elements.btnCloseConfig.addEventListener("click", () => {
        elements.modalConfig.classList.remove("open");
      });
    }

    if (elements.modalConfig) {
      elements.modalConfig.addEventListener("click", (e) => {
        if (e.target === elements.modalConfig) {
          elements.modalConfig.classList.remove("open");
        }
      });
    }

    // Lưu Webhook URL
    if (elements.btnSaveWebhook) {
      elements.btnSaveWebhook.addEventListener("click", () => {
        const url = elements.inputWebhookUrl.value.trim();
        window.sheetSync.setWebhookUrl(url);
        elements.webhookSaveNotice.style.display = "block";
        setTimeout(() => {
          elements.webhookSaveNotice.style.display = "none";
          elements.modalConfig.classList.remove("open");
        }, 1200);
      });
    }

    // Sao chép mã Google Apps Script
    if (elements.btnCopyScriptCode) {
      elements.btnCopyScriptCode.addEventListener("click", () => {
        const codeText = elements.sampleCodeBlock.innerText;
        navigator.clipboard.writeText(codeText).then(() => {
          elements.btnCopyScriptCode.innerText = "✓ Đã chép!";
          setTimeout(() => {
            elements.btnCopyScriptCode.innerText = "Sao chép mã";
          }, 2000);
        });
      });
    }
  }

  // Xử lý bắt đầu thi sau khi đăng nhập
  function handleLoginSubmit(e) {
    e.preventDefault();
    const name = elements.inputName.value.trim();
    const classCode = elements.inputClass.value.trim();

    if (!name || !classCode) {
      elements.loginError.style.display = "block";
      elements.loginError.textContent = "Vui lòng nhập đầy đủ Họ và tên cùng Mã lớp học!";
      return;
    }

    elements.loginError.style.display = "none";
    state.studentName = name;
    state.classCode = classCode;

    // Sinh đề thi ngẫu nhiên: 10 Dễ, 5 Khá, 5 Khó, xáo trộn
    state.questions = window.generateTestSet();
    state.currentIndex = 0;
    state.userAnswers = new Array(20).fill(null);
    state.questionTimes = new Array(20).fill(0);
    state.totalSecondsElapsed = 0;
    state.violationCount = 0; // Đặt lại số lần vi phạm cho bài thi mới
    state.isQuizActive = true; // KÍCH HOẠT CHẾ ĐỘ THI
    state.isCurrentlyBlurred = false;

    // Reset huy hiệu cảnh báo trên header
    if (elements.quizViolationBadge) {
      elements.quizViolationBadge.style.display = "none";
      if (elements.quizViolationBadgeText) {
        elements.quizViolationBadgeText.textContent = "Cảnh báo rời tab: 0 lần";
      }
    }

    // Cập nhật thông tin thí sinh lên thanh giao diện
    elements.displayCandidateName.textContent = state.studentName;
    elements.displayCandidateClass.textContent = `Lớp: ${state.classCode}`;
    elements.candidateAvatar.textContent = getInitials(state.studentName);

    // Chuyển sang màn hình thi
    switchScreen("quiz");

    // Bắt đầu đếm tổng thời gian
    startTotalTimer();

    // Bắt đầu vòng kiểm tra mất tiêu điểm liên tục
    startHeartbeat();

    // Hiển thị câu hỏi đầu tiên
    loadCurrentQuestion();
  }

  function getInitials(name) {
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  // Chuyển đổi qua lại giữa các màn hình
  function switchScreen(screenName) {
    elements.screenLogin.style.display = screenName === "login" ? "block" : "none";
    elements.screenQuiz.style.display = screenName === "quiz" ? "block" : "none";
    elements.screenResult.style.display = screenName === "result" ? "block" : "none";

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Đếm tổng thời gian làm bài
  function startTotalTimer() {
    clearInterval(state.totalTimerId);
    state.totalTimerId = setInterval(() => {
      state.totalSecondsElapsed++;
    }, 1000);
  }

  // Bắt đầu đếm ngược 60 giây cho 1 câu
  function startQuestionTimer() {
    clearInterval(state.timerId);
    state.questionTimer = 60;
    updateTimerVisual(60);

    state.timerId = setInterval(() => {
      state.questionTimer--;
      updateTimerVisual(state.questionTimer);

      // Khi hết 60 giây -> Tự động chuyển qua câu kế tiếp cho dù có chọn đáp án hay không!
      if (state.questionTimer <= 0) {
        clearInterval(state.timerId);
        advanceQuestion(false); // tự động nhảy câu
      }
    }, 1000);
  }

  // Cập nhật giao diện đồng hồ
  function updateTimerVisual(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    elements.timerDigits.textContent = `${min < 10 ? '0' : ''}${min}:${sec < 10 ? '0' : ''}${sec}`;

    // Cập nhật vòng tròn SVG (dashoffset: 0 là 100%, 100 là 0%)
    const offset = 100 - (seconds / 60) * 100;
    elements.timerCircleProgress.style.strokeDashoffset = offset;

    // Trạng thái cảnh báo màu sắc & rung đập
    elements.timerContainer.classList.remove("warning", "danger");
    if (seconds <= 10) {
      elements.timerContainer.classList.add("danger");
    } else if (seconds <= 20) {
      elements.timerContainer.classList.add("warning");
    }
  }

  // Tải nội dung câu hỏi hiện tại
  function loadCurrentQuestion() {
    const q = state.questions[state.currentIndex];
    const qNum = state.currentIndex + 1;

    // Cập nhật thanh tiến trình
    elements.progressText.textContent = `Câu ${qNum} / 20`;
    const percent = Math.round((qNum / 20) * 100);
    elements.progressPercent.textContent = `${percent}%`;
    elements.progressFill.style.width = `${percent}%`;

    // Cập nhật thông tin câu hỏi
    elements.questionNumberPill.textContent = `Câu hỏi ${qNum} trên 20`;
    elements.questionLevelBadge.className = `level-badge ${q.level}`;
    elements.questionLevelBadge.textContent = `${q.levelLabel} (1đ)`;
    elements.questionTopicTag.textContent = q.topic || "ITBA";

    // Phân tách nội dung câu hỏi nếu có đoạn code SQL
    renderQuestionText(q.question);

    // Render 4 đáp án
    renderOptions(q);

    // Cập nhật nhãn nút Next
    if (state.currentIndex === 19) {
      elements.btnNextQuestion.innerHTML = `Hoàn thành bài thi <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    } else {
      elements.btnNextQuestion.innerHTML = `Câu tiếp theo <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    }

    // Bắt đầu đếm ngược 60 giây cho câu mới
    startQuestionTimer();
  }

  let typewriterTimer = null;

  // Render câu hỏi với hiệu ứng gõ phím Monospace phong cách Terminal HUD
  function renderQuestionText(rawText) {
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }

    let mainText = rawText;
    let codeText = null;

    if (rawText.includes("```")) {
      const parts = rawText.split("```");
      mainText = parts[0].trim();
      codeText = parts[1].replace(/^(sql|javascript|json)/i, "").trim();
      elements.questionCodeSnippet.style.display = "none";
      elements.questionCodeSnippet.textContent = codeText;
    } else {
      elements.questionCodeSnippet.style.display = "none";
    }

    elements.questionContent.classList.add("is-typing");
    elements.questionContent.textContent = "";

    const cursor = document.createElement("span");
    cursor.className = "terminal-cursor-inline";
    cursor.textContent = "▋";
    elements.questionContent.appendChild(cursor);

    let charIndex = 0;
    const totalChars = mainText.length;
    // Tốc độ gõ nhịp nhàng, êm mắt (~900ms - 1.1s để mắt dễ dàng quan sát hiệu ứng)
    const chunkSize = Math.max(1, Math.ceil(totalChars / 55));
    const stepInterval = 18; // ms

    // Cho phép click vào câu hỏi để hiện ngay lập tức nếu không muốn đợi
    elements.questionContent.onclick = () => {
      if (typewriterTimer) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
        elements.questionContent.textContent = mainText;
        elements.questionContent.classList.remove("is-typing");
        if (codeText) {
          elements.questionCodeSnippet.style.display = "block";
        }
      }
    };

    typewriterTimer = setInterval(() => {
      charIndex += chunkSize;
      if (charIndex >= totalChars) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
        elements.questionContent.textContent = mainText;
        elements.questionContent.classList.remove("is-typing");
        if (codeText) {
          elements.questionCodeSnippet.style.display = "block";
        }
      } else {
        elements.questionContent.textContent = mainText.slice(0, charIndex);
        elements.questionContent.appendChild(cursor);
      }
    }, stepInterval);
  }

  // Render danh sách lựa chọn A, B, C, D
  function renderOptions(q) {
    elements.optionsContainer.innerHTML = "";
    const options = ["A", "B", "C", "D"];

    options.forEach((key) => {
      const optText = q.options[key] || "";
      const optionDiv = document.createElement("div");
      optionDiv.className = "option-item";
      optionDiv.setAttribute("data-key", key);

      // Nếu câu này đã được chọn trước đó
      if (state.userAnswers[state.currentIndex] === key) {
        optionDiv.classList.add("selected");
      }

      optionDiv.innerHTML = `
        <div class="option-key">${key}</div>
        <div class="option-text">${escapeHtml(optText)}</div>
      `;

      optionDiv.addEventListener("click", () => {
        // Đánh dấu chọn
        const allOpts = elements.optionsContainer.querySelectorAll(".option-item");
        allOpts.forEach(o => o.classList.remove("selected"));
        optionDiv.classList.add("selected");

        // Lưu đáp án thí sinh đã chọn
        state.userAnswers[state.currentIndex] = key;
      });

      elements.optionsContainer.appendChild(optionDiv);
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Chuyển sang câu tiếp theo hoặc kết thúc bài thi
  function advanceQuestion(isManual) {
    // Dừng timer của câu hiện tại
    clearInterval(state.timerId);

    // Ghi nhận thời gian làm câu hỏi hiện tại (1 đến 60 giây) cho biểu đồ Sparkline
    const timeSpent = Math.max(1, Math.min(60, 60 - state.questionTimer));
    state.questionTimes[state.currentIndex] = timeSpent;

    // Nếu chưa hoàn thành 20 câu
    if (state.currentIndex < 19) {
      state.currentIndex++;
      loadCurrentQuestion();
    } else {
      // Đã hoàn tất cả 20 câu -> Nộp bài & Hiển thị kết quả
      finishTest();
    }
  }

  // Kết thúc bài thi
  async function finishTest() {
    state.isQuizActive = false; // TẮT CHẾ ĐỘ THI
    stopHeartbeat();

    // Gỡ bỏ màn che bảo mật nếu đang mở
    if (elements.screenPrivacyShield) {
      elements.screenPrivacyShield.classList.remove("active");
    }
    if (elements.questionCard) {
      elements.questionCard.classList.remove("blurred-screen");
    }

    clearInterval(state.timerId);
    clearInterval(state.totalTimerId);

    // Tính toán kết quả
    let score = 0;
    let correctCount = 0;
    let easyCorrect = 0;
    let mediumCorrect = 0;
    let hardCorrect = 0;

    const questionResults = state.questions.map((q, idx) => {
      const userAns = state.userAnswers[idx];
      const isCorrect = userAns === q.correct;
      if (isCorrect) {
        score += 1;
        correctCount += 1;
        if (q.level === 'easy') easyCorrect++;
        if (q.level === 'medium') mediumCorrect++;
        if (q.level === 'hard') hardCorrect++;
      }

      return {
        id: q.id,
        level: q.level,
        levelLabel: q.levelLabel,
        topic: q.topic,
        question: q.question,
        options: q.options,
        userAnswer: userAns,
        correctAnswer: q.correct,
        isCorrect: isCorrect,
        explanation: q.explanation
      };
    });

    const percentage = Math.round((correctCount / 20) * 100);
    const durationFormatted = formatDuration(state.totalSecondsElapsed);

    // Chuẩn bị payload gửi Google Sheets
    const payload = {
      submittedAt: new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      studentName: state.studentName,
      classCode: state.classCode,
      score: score,
      correctCount: correctCount,
      percentage: percentage,
      easyCorrect: easyCorrect,
      mediumCorrect: mediumCorrect,
      hardCorrect: hardCorrect,
      duration: durationFormatted,
      violationCount: state.violationCount,
      violations: state.violationCount + " lần",
      questionTimes: [...state.questionTimes],
      questionResults: questionResults,
      details: questionResults.map((r, i) => `C${i + 1}:${r.userAnswer || 'X'}(${r.isCorrect ? '✓' : '✗'})`).join(" | ")
    };

    state.currentPayload = payload;

    // Hiển thị giao diện màn hình kết quả
    renderResultScreen(payload);
    switchScreen("result");

    // Gửi dữ liệu về Google Sheets
    elements.syncStatusBox.className = "sync-status-box pending";
    elements.syncStatusBox.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Đang gửi dữ liệu kết quả lên Google Sheet...`;

    const syncResponse = await window.sheetSync.submitResult(payload);

    if (syncResponse.success) {
      elements.syncStatusBox.className = "sync-status-box success";
      elements.syncStatusBox.innerHTML = `✓ ${syncResponse.message}`;
    } else if (syncResponse.noUrl) {
      elements.syncStatusBox.className = "sync-status-box pending";
      elements.syncStatusBox.innerHTML = `ℹ Chưa cài đặt Google Sheet Webhook. Kết quả đã lưu an toàn trên máy.`;
    } else {
      elements.syncStatusBox.className = "sync-status-box error";
      elements.syncStatusBox.innerHTML = `⚠ ${syncResponse.message}`;
    }
  }

  function formatDuration(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins} phút ${secs < 10 ? '0' : ''}${secs} giây`;
  }

  // Render màn hình kết quả chi tiết
  function renderResultScreen(payload) {
    elements.resStudentName.textContent = payload.studentName;
    elements.resClassCode.textContent = payload.classCode;
    elements.resScoreNumber.textContent = payload.score;

    // Vòng tròn SVG điểm số (chu vi = 2 * PI * 45 ≈ 283)
    // offset = 283 - (score / 20) * 283
    const circumference = 283;
    const targetOffset = circumference - (payload.score / 20) * circumference;
    setTimeout(() => {
      elements.scoreCircleBar.style.strokeDashoffset = targetOffset;
    }, 100);

    // Xếp loại
    if (payload.score >= 17) {
      elements.resRankBadge.className = "score-badge-rank rank-excellent";
      elements.resRankBadge.textContent = "🏆 XUẤT SẮC - ĐẠT CHUẨN ITBA JUNIOR";
    } else if (payload.score >= 12) {
      elements.resRankBadge.className = "score-badge-rank rank-pass";
      elements.resRankBadge.textContent = "⭐ ĐẠT YÊU CẦU NỀN TẢNG ITBA";
    } else {
      elements.resRankBadge.className = "score-badge-rank rank-retry";
      elements.resRankBadge.textContent = "📖 CẦN ÔN TẬP THÊM KIẾN THỨC";
    }

    elements.resCorrectCount.textContent = `${payload.correctCount} / 20 (${payload.percentage}%)`;
    elements.resEasyCorrect.textContent = `${payload.easyCorrect} / 10`;
    elements.resMediumCorrect.textContent = `${payload.mediumCorrect} / 5`;
    elements.resHardCorrect.textContent = `${payload.hardCorrect} / 5`;
    elements.resDuration.textContent = payload.duration;

    // Hiển thị số lần rời tab / nghi vấn chụp ảnh
    if (elements.resViolationCount) {
      elements.resViolationCount.textContent = `${payload.violationCount} lần`;
      elements.resViolationCount.style.color = payload.violationCount === 0 ? "#34d399" : "#fb7185";
    }

    // Render biểu đồ mini Sparkline thời gian làm bài từng câu
    renderSparkline(payload.questionTimes || state.questionTimes, payload.questionResults);

    // Render danh sách xem lại 20 câu hỏi có đáp án và giải thích
    renderReviewQuestions(payload.questionResults);
  }

  // Render biểu đồ mini (Sparkline) thời gian hoàn thành từng câu
  function renderSparkline(times, results) {
    if (!elements.sparklineBars) return;
    elements.sparklineBars.innerHTML = "";

    const validTimes = Array.isArray(times) && times.length === 20 ? times : new Array(20).fill(15);
    const sum = validTimes.reduce((acc, t) => acc + (t || 0), 0);
    const avg = (sum / 20).toFixed(1);

    if (elements.sparklineAvgText) {
      elements.sparklineAvgText.textContent = `Trung bình: ${avg}s / câu`;
    }

    validTimes.forEach((timeSec, idx) => {
      const qNum = idx + 1;
      const res = results && results[idx];
      const isCorrect = res ? res.isCorrect : null;
      const sec = Math.max(1, Math.min(60, timeSec || 1));

      // Chiều cao tương đối theo thang 60s (tối thiểu 10% để luôn nhìn thấy cột)
      const heightPercent = Math.max(10, Math.round((sec / 60) * 100));

      let speedClass = "fast";
      if (sec > 45) {
        speedClass = "slow";
      } else if (sec >= 20) {
        speedClass = "medium";
      }

      const col = document.createElement("div");
      col.className = "sparkline-bar-col";

      const correctnessText = isCorrect === true ? "✓ Đúng" : (isCorrect === false ? "✗ Sai" : "");
      const tooltip = document.createElement("div");
      tooltip.className = "sparkline-tooltip";
      tooltip.textContent = `C${qNum}: ${sec}s ${correctnessText ? '• ' + correctnessText : ''}`;

      const bar = document.createElement("div");
      bar.className = `sparkline-bar ${speedClass}`;
      bar.style.height = `${heightPercent}%`;

      const label = document.createElement("div");
      label.className = "sparkline-bar-label";
      label.textContent = `${qNum}`;

      col.appendChild(tooltip);
      col.appendChild(bar);
      col.appendChild(label);

      elements.sparklineBars.appendChild(col);
    });
  }

  // Render xem lại chi tiết 20 câu
  function renderReviewQuestions(results) {
    elements.reviewList.innerHTML = "";

    results.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = `review-card ${q.isCorrect ? 'correct-card' : 'wrong-card'}`;

      const userAnsText = q.userAnswer ? `${q.userAnswer}. ${q.options[q.userAnswer] || ''}` : "Chưa trả lời (Hết giờ)";
      const correctAnsText = `${q.correctAnswer}. ${q.options[q.correctAnswer] || ''}`;

      card.innerHTML = `
        <div class="review-card-top">
          <div>
            <span class="level-badge ${q.level}">${q.levelLabel}</span>
            <span class="topic-tag" style="margin-left: 8px;">${escapeHtml(q.topic || 'ITBA')}</span>
          </div>
          <span style="font-weight: 700; font-size: 0.85rem; color: ${q.isCorrect ? '#34d399' : '#fb7185'};">
            ${q.isCorrect ? '✓ Đúng (+1đ)' : '✗ Sai (0đ)'}
          </span>
        </div>
        <div class="review-q-title">Câu ${idx + 1}: ${escapeHtml(q.question)}</div>
        <div class="review-answers-box">
          <div class="review-ans-row">
            <span class="review-ans-label">Đáp án của bạn:</span>
            <span class="review-ans-val ${q.isCorrect ? 'correct' : 'wrong'}">${escapeHtml(userAnsText)}</span>
          </div>
          <div class="review-ans-row">
            <span class="review-ans-label">Đáp án chính xác:</span>
            <span class="review-ans-val correct">${escapeHtml(correctAnsText)}</span>
          </div>
        </div>
        <div class="review-explanation">
          <strong>💡 Giải thích chi tiết:</strong> ${escapeHtml(q.explanation || '')}
        </div>
      `;

      elements.reviewList.appendChild(card);
    });
  }

  // Làm lại bài thi mới
  function restartTest() {
    switchScreen("login");
  }

  // Chạy khi DOM tải xong
  document.addEventListener("DOMContentLoaded", init);
})();
