const budgetInput = document.getElementById("budget");
const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");
const addExpenseButton = document.getElementById("add-expense");
const clearExpensesButton = document.getElementById("clear-expenses");
const expenseList = document.getElementById("expense-list");
const totalSpentEl = document.getElementById("total-spent");
const todayBalanceEl = document.getElementById("today-balance");
const balanceLabelEl = document.getElementById("balance-label");
const tomorrowBudgetEl = document.getElementById("tomorrow-budget");

let expenses = [];

const formatCurrency = (value) => `₹${value.toFixed(0)}`;

const renderExpenses = () => {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "expense-list__empty";
    emptyItem.textContent = "No expenses yet. Add your first one above.";
    expenseList.appendChild(emptyItem);
    return;
  }

  expenses.forEach(({ name, amount }) => {
    const item = document.createElement("li");
    item.className = "expense-list__item";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = name;

    const amountSpan = document.createElement("span");
    amountSpan.textContent = formatCurrency(amount);

    item.appendChild(nameSpan);
    item.appendChild(amountSpan);
    expenseList.appendChild(item);
  });
};

const updateSummary = () => {
  const budget = Number(budgetInput.value) || 0;
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = budget - totalSpent;
  const tomorrowBudget = budget + balance;

  totalSpentEl.textContent = formatCurrency(totalSpent);
  todayBalanceEl.textContent = formatCurrency(balance);
  tomorrowBudgetEl.textContent = formatCurrency(tomorrowBudget);

  if (balance < 0) {
    balanceLabelEl.textContent = "Over budget today";
    balanceLabelEl.style.color = "#b91c1c";
  } else if (balance === 0) {
    balanceLabelEl.textContent = "Exactly on budget";
    balanceLabelEl.style.color = "#4b5563";
  } else {
    balanceLabelEl.textContent = "Within budget";
    balanceLabelEl.style.color = "#15803d";
  }
};

const addExpense = () => {
  const name = expenseNameInput.value.trim();
  const amount = Number(expenseAmountInput.value);

  if (!name || Number.isNaN(amount) || amount <= 0) {
    return;
  }

  expenses.push({ name, amount });
  expenseNameInput.value = "";
  expenseAmountInput.value = "";

  renderExpenses();
  updateSummary();
};

addExpenseButton.addEventListener("click", addExpense);
expenseAmountInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addExpense();
  }
});

budgetInput.addEventListener("input", updateSummary);
clearExpensesButton.addEventListener("click", () => {
  expenses = [];
  renderExpenses();
  updateSummary();
});

renderExpenses();
updateSummary();
