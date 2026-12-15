const menuEl = document.getElementById("menu-el");
const sidebarEl = document.getElementById("sidebar-el");
const exitEl = document.getElementById("exit-el");
menuEl.addEventListener("click", function () {
  sidebarEl.classList.toggle("hidden");
});

exitEl.addEventListener("click", function () {
  sidebarEl.classList.toggle("hidden");
});
document.addEventListener("touchstart", () => {
  passive: true;
});

let userNameEl = document.getElementById("user-name-el");
userNameEl.textContent = "khairi";

let;
