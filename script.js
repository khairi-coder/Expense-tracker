const transactions = [];
const menuEl = document.getElementById("menu-el");
const sidebarEl = document.getElementById("sidebar-el");
const exitEl = document.getElementById("exit-el");
menuEl.addEventListener("click", function () {
  sidebarEl.classList.toggle("hidden");
});

exitEl.addEventListener("click", function () {
  sidebarEl.classList.toggle("hidden");
});

const userNameEl = document.getElementById("user-name-el");
userNameEl.textContent = "khairi";

const dashboardBtn = document.getElementById("dashboard-btn");
const homeBtn = document.getElementById("home-btn");
const dashboard = document.getElementById("dashboard");
const home = document.getElementById("home");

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

const transactionBtn = document.querySelector("#transaction-btn");
const transaction = document.querySelector("#transaction");
transactionBtn.addEventListener("click", function () {
  transaction.classList.remove("hidden");
  home.classList.add("hidden");
  dashboard.classList.add("hidden");
  sidebarEl.classList.add("hidden");
});

const trackingBtn = document.querySelector("#tracking-btn");
trackingBtn.addEventListener("click", function () {
  transactionBtn.click();
});

let money = 0;
let money2 = 0;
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

const recentTransaction = document.querySelector("#recent-transaction");
const li = document.createElement("li");

const transactionForm = document.querySelector("#transaction-form");

const submitBtn = document.querySelector("#submit-btn");
transactionForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const description = document.querySelector("#description").value;

  const amount = Number(document.querySelector("#amount").value);

  const categories = document.querySelector("#categories").value;

  const date = document.querySelector("#date").value;

  const type = document.querySelector('input[name="type"]:checked').value;

  const allTransaction = {
    description: description,
    amount: amount,
    categories: categories,
    date: date,
    type: type,
  };

  transactions.push(allTransaction);
  if (type === "income") {
    money += amount;
  } else {
    money2 += amount;
  }
  incomeEl.textContent = currencyConverter.format(money);
  expenseEl.textContent = currencyConverter.format(money2);

  const updatedBalance = money - money2;

  availableEl.textContent = currencyConverter.format(updatedBalance);
  totalBalance.textContent = currencyConverter.format(updatedBalance);

  recentTransaction.innerHTML = "";
  transactions.forEach(function (transactions) {
    const li = document.createElement("li");
    li.textContent = `${transactions.description} - ${currencyConverter.format(transactions.amount)}`;
    recentTransaction.append(li);
  });
  transaction.classList.add("hidden");
  dashboard.classList.remove("hidden");
  transactionForm.reset();
});
