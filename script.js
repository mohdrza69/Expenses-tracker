const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');

const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const transactionListEl = document.getElementById('transaction-list');

let transactions = getTransactions();

function formatCurrency(amount) {
  return `Rs.${Number(amount).toFixed(2)}`;
}

function generateId() {
  return Date.now().toString();
}

function renderSummary() {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  balanceEl.textContent = formatCurrency(balance);
  incomeEl.textContent = formatCurrency(income);
  expenseEl.textContent = formatCurrency(expense);
}

function renderTransactionList() {
  transactionListEl.innerHTML = '';

  if (transactions.length === 0) {
    const emptyMsg = document.createElement('li');
    emptyMsg.textContent = 'No transactions yet. Add one above.';
    transactionListEl.appendChild(emptyMsg);
    return;
  }

  const sorted = [...transactions].sort((a, b) => b.id - a.id);

  sorted.forEach(t => {
    const li = document.createElement('li');

    // Wrapper for description + meta (matches CSS: .details)
    const details = document.createElement('div');
    details.classList.add('details');

    const desc = document.createElement('span');
    desc.classList.add('description');
    desc.textContent = t.description;

    const meta = document.createElement('span');
    meta.classList.add('meta');
    meta.textContent = `${t.category} · ${t.date}`;

    details.appendChild(desc);
    details.appendChild(meta);

    // Amount (matches CSS: .amount.income / .amount.expense)
    const amount = document.createElement('span');
    amount.classList.add('amount', t.type);
    const sign = t.type === 'income' ? '+' : '-';
    amount.textContent = `${sign} ${formatCurrency(t.amount)}`;

    // Delete button (matches CSS: .delete-btn)
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTransaction(t.id));

    li.appendChild(details);
    li.appendChild(amount);
    li.appendChild(deleteBtn);

    transactionListEl.appendChild(li);
  });
}

function render() {
  renderSummary();
  renderTransactionList();
}

function handleFormSubmit(e) {
  e.preventDefault();

  const newTransaction = {
    id: generateId(),
    description: descriptionInput.value.trim(),
    amount: parseFloat(amountInput.value),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value
  };

  transactions.push(newTransaction);
  saveTransactions(transactions);
  render();

  form.reset();
  descriptionInput.focus();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveTransactions(transactions);
  render();
}

form.addEventListener('submit', handleFormSubmit);
render();