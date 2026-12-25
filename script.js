const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".nav");

function setMenu(open) {
  menu.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
}

// Buka / tutup saat hamburger diklik
hamburger.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

// Tutup setelah salah satu menu dipilih
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Tutup kalau klik di luar menu
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !hamburger.contains(event.target)) {
    setMenu(false);
  }
});

// Tutup dengan tombol Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});