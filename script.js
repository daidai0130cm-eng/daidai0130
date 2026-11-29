// ====================
//   1. スクロールで見出しや中身をふわっと表示
// ====================
const targets = document.querySelectorAll("h2, h3, p, ul, table");

targets.forEach((el) => el.classList.add("fade"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
});

targets.forEach((el) => observer.observe(el));

// ====================
//   2. ダークモード切り替え（選んだ設定は次回も保持）
// ====================
const themeBtn = document.getElementById("theme-btn");

try {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
} catch (e) {}

function updateThemeLabel() {
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀ ライト" : "🌙 ダーク";
}
updateThemeLabel();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  updateThemeLabel();
  try {
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  } catch (e) {}
});

// ====================
//   3. 「トップへ戻る」ボタン
// ====================
const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("visible", window.scrollY > 300);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ====================
//   4. フッターの年を自動で今年にする
// ====================
document.getElementById("year").textContent = new Date().getFullYear();
