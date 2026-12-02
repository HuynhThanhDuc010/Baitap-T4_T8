document.addEventListener("DOMContentLoaded", () => {
  const exercise = document.body.dataset.exercise;

  // T4: Thêm hoặc xóa class dark-mode trên body.
  if (exercise === "T4") {
    const button = document.getElementById("dark-toggle");
    const status = document.getElementById("dark-status");
    button.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      status.textContent = document.body.classList.contains("dark-mode")
        ? "Giao diện hiện tại: Tối" : "Giao diện hiện tại: Sáng";
    });
  }

  // T5: Đếm ngược 10 giây; clearInterval dừng bộ đếm khi hết giờ.
  if (exercise === "T5") {
    let seconds = 10;
    let timer = null;
    const display = document.getElementById("timer");
    document.getElementById("timer-start").addEventListener("click", () => {
      if (timer !== null || seconds <= 0) return;
      display.textContent = seconds;
      timer = setInterval(() => {
        seconds--;
        display.textContent = seconds;
        if (seconds <= 0) {
          clearInterval(timer);
          timer = null;
          display.textContent = "HẾT GIỜ!";
        }
      }, 1000);
    });
    document.getElementById("timer-reset").addEventListener("click", () => {
      clearInterval(timer);
      timer = null;
      seconds = 10;
      display.textContent = seconds;
    });
  }

  // T6: Dùng phép chia dư để xác định số chẵn hoặc lẻ.
  if (exercise === "T6") {
    document.getElementById("check-number").addEventListener("click", () => {
      const raw = document.getElementById("number-input").value.trim();
      const result = document.getElementById("parity-result");
      if (raw === "" || !Number.isInteger(Number(raw))) {
        result.textContent = "Vui lòng nhập một số nguyên hợp lệ.";
        return;
      }
      const number = Number(raw);
      result.textContent = number % 2 === 0 ? "Số chẵn" : "Số lẻ";
    });
  }

  // T7: reduce cộng dồn tất cả phần tử trong mảng.
  if (exercise === "T7") {
    document.getElementById("sum-button").addEventListener("click", () => {
      const numbers = [1, 5, 10, 2];
      const sum = numbers.reduce((total, current) => total + current, 0);
      document.getElementById("sum-output").textContent =
        `Mảng: [${numbers.join(", ")}] | Tổng = ${sum}`;
    });
  }

  // T8: Vòng lặp for tạo 10 phép nhân của số đã nhập.
  if (exercise === "T8") {
    document.getElementById("table-button").addEventListener("click", () => {
      const n = Number(document.getElementById("table-number").value);
      const output = document.getElementById("table-output");
      if (!Number.isInteger(n) || n < 1 || n > 99) {
        output.textContent = "Vui lòng nhập số nguyên từ 1 đến 99.";
        return;
      }
      let lines = [];
      for (let i = 1; i <= 10; i++) lines.push(`${n} × ${i} = ${n * i}`);
      output.textContent = lines.join("\\n");
    });
  }

  // K4: Chia 50 mục thành các trang, mỗi trang 10 mục.
  if (exercise === "K4") {
    const data = Array.from({ length: 50 }, (_, i) => `Mục ${i + 1}`);
    const perPage = 10;
    const list = document.getElementById("page-list");
    const pagination = document.getElementById("pagination");
    const info = document.getElementById("page-info");
    function displayPage(page) {
      const start = (page - 1) * perPage;
      list.replaceChildren();
      data.slice(start, start + perPage).forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      pagination.replaceChildren();
      for (let p = 1; p <= Math.ceil(data.length / perPage); p++) {
        const button = document.createElement("button");
        button.textContent = p;
        if (p === page) button.classList.add("active");
        button.addEventListener("click", () => displayPage(p));
        pagination.appendChild(button);
      }
      info.textContent = `Trang ${page} / ${Math.ceil(data.length / perPage)} — đang hiển thị ${start + 1} đến ${Math.min(start + perPage, data.length)}.`;
    }
    displayPage(1);
  }

  // K5: Bắt đầu kéo khi nhấn chuột, cập nhật vị trí khi rê chuột, kết thúc khi thả.
  if (exercise === "K5") {
    const area = document.getElementById("drag-area");
    const box = document.getElementById("draggable");
    const status = document.getElementById("drag-status");
    let dragging = false, offsetX = 0, offsetY = 0;
    box.addEventListener("mousedown", e => {
      dragging = true;
      const rect = box.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      box.style.cursor = "grabbing";
    });
    document.addEventListener("mousemove", e => {
      if (!dragging) return;
      const areaRect = area.getBoundingClientRect();
      let left = e.clientX - areaRect.left - offsetX;
      let top = e.clientY - areaRect.top - offsetY;
      left = Math.max(0, Math.min(left, area.clientWidth - box.offsetWidth));
      top = Math.max(0, Math.min(top, area.clientHeight - box.offsetHeight));
      box.style.position = "absolute";
      area.style.position = "relative";
      box.style.left = `${left}px`;
      box.style.top = `${top}px`;
    });
    document.addEventListener("mouseup", () => {
      if (dragging) status.textContent = "Đã thả phần tử ở vị trí mới.";
      dragging = false;
      box.style.cursor = "grab";
    });
  }

  // K6: Lắng nghe phím mũi tên và thay đổi tọa độ dọc của khối.
  if (exercise === "K6") {
    let y = 0;
    const box = document.getElementById("moving-box");
    const status = document.getElementById("move-status");
    function move(direction) {
      y += direction * 10;
      box.style.transform = `translateY(${y}px)`;
      status.textContent = `Vị trí dọc: ${y} px`;
    }
    document.addEventListener("keydown", e => {
      if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    });
    document.getElementById("move-up").addEventListener("click", () => move(-1));
    document.getElementById("move-down").addEventListener("click", () => move(1));
  }

  // K7: Dịch chuyển nền theo một nửa khoảng cuộn của trang.
  if (exercise === "K7") {
    const background = document.getElementById("parallax-bg");
    window.addEventListener("scroll", () => {
      background.style.transform = `translateY(${window.scrollY * 0.5}px)`;
    });
  }

  // K8: Tính BMI theo công thức được yêu cầu trong bài thực hành.
  if (exercise === "K8") {
    document.getElementById("bmi-button").addEventListener("click", () => {
      const weight = Number(document.getElementById("weight").value);
      const height = Number(document.getElementById("height").value);
      const result = document.getElementById("bmi-result");
      if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        result.textContent = "Vui lòng nhập cân nặng và chiều cao hợp lệ.";
        return;
      }
      const bmi = weight / (height * height);
      let category = "";
      if (bmi < 18.5) category = "Thiếu cân (ngưỡng tham khảo dành cho người trưởng thành)";
      else if (bmi < 25) category = "Bình thường (ngưỡng tham khảo dành cho người trưởng thành)";
      else category = "Thừa cân (ngưỡng tham khảo dành cho người trưởng thành)";
      result.textContent = `BMI = ${bmi.toFixed(2)}\\n${category}\\nLưu ý: không áp dụng các ngưỡng phân loại người trưởng thành cho người dưới 18 tuổi.`;
    });
  }
});
