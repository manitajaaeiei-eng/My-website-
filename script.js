// วาง URL ของ Web App จาก Google Apps Script ตรงนี้
const SHEET_URL = "วาง_URL_WEB_APP_ที่นี่";
document.getElementById("f").addEventListener("submit", async e => {
  e.preventDefault();
  const s = document.getElementById("status"), b = e.target.querySelector("button");
  if (SHEET_URL.startsWith("วาง")) { s.textContent = "ยังไม่ได้ใส่ URL ของ Apps Script ใน script.js"; return; }
  b.disabled = true; s.textContent = "กำลังส่ง...";
  try {
    await fetch(SHEET_URL, { method: "POST", mode: "no-cors", body: new URLSearchParams(new FormData(e.target)) });
    s.textContent = "ส่งข้อความเรียบร้อย ขอบคุณครับ/ค่ะ"; e.target.reset();
  } catch { s.textContent = "ส่งไม่สำเร็จ ลองใหม่อีกครั้ง"; }
  b.disabled = false;
});
