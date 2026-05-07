// Elements
const form = document.getElementById("expenseForm");
const list = document.getElementById("list");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

// Load data
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Toggle popup
function togglePopup() {
  document.getElementById("popup").classList.toggle("active");
}

// Add Transaction
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (!title || !amount) return;

  const newTransaction = {
    id: Date.now(),
    title,
    amount,
    type
  };

  transactions.push(newTransaction);

  updateUI();

  form.reset();
  togglePopup();
});

// Update UI
function updateUI() {
  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${t.title}</span>
      <span>₹${t.amount}</span>
      <button onclick="deleteTransaction(${t.id})">❌</button>
    `;

    // Animation
    li.style.opacity = "0";
    setTimeout(() => {
      li.style.opacity = "1";
    }, 100);

    list.appendChild(li);

    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  const balance = income - expense;

  balanceEl.innerText = balance;
  incomeEl.innerText = income;
  expenseEl.innerText = expense;

  // Save to localStorage
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Delete Transaction
function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  updateUI();
}

// Initial load
updateUI();