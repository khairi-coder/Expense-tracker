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

const userNameEl = document.getElementById("user-name-el");
userNameEl.textContent = "khairi";

const dashboardBtn = document.getElementById("dashboard-btn");
const homeBtn = document.getElementById("home-btn");
dashboardBtn.addEventListener("click", function () {
  dashboard.classList.remove("hidden");
  home.classList.add("hidden");
  sidebarEl.classList.add("hidden");
});

homeBtn.addEventListener("click", function () {
  home.classList.remove("hidden");
  dashboard.classList.add("hidden");
  sidebarEl.classList.add("hidden");
});

let money = 100000;
let money2 = 50000;
const incomeEl = document.getElementById("income-el");

const currencyConverter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
});

let formattedMoney = currencyConverter.format(money);
incomeEl.textContent = formattedMoney;

formattedMoney = currencyConverter.format(money2);
const expenseEl = document.getElementById("expense-el");
expenseEl.textContent = formattedMoney;

const balance = money - money2;
formattedMoney = currencyConverter.format(balance);
const availableEl = document.getElementById("Available-el");
availableEl.textContent = formattedMoney;

const totalBalance = document.getElementById("total-balance");
totalBalance.textContent = formattedMoney;
