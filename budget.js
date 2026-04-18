//QUẢN LÝ CHI TIÊU 
let transactions = JSON.parse(localStorage.getItem('tech_budget')) || [];

const budgetForm = document.getElementById('budget-form');
const budgetList = document.getElementById('budget-list');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const balanceEl = document.getElementById('balance');

function formatCurrency(amount) {
    return amount.toLocaleString('vi-VN') + " đ";
}

function saveBudget() {
    localStorage.setItem('tech_budget', JSON.stringify(transactions));
    renderBudget();
}

function renderBudget() {
    budgetList.innerHTML = '';

    transactions.forEach((t, i) => {
        const li = document.createElement('li');
        li.className = 'task-item'; 
        
        const amountColor = t.type === 'income' ? '#4ade80' : '#f87171';
        const sign = t.type === 'income' ? '+' : '-';

        li.innerHTML = `
            <div class="task-info">
                <span style="color: ${amountColor}; font-weight: bold; width: 100px; display: inline-block;">${sign}${formatCurrency(t.amount)}</span> 
                <span style="color: var(--text-muted);">| ${t.desc}</span>
            </div>
            <button class="delete-btn" onclick="deleteTransaction(${i})">Xóa</button>
        `;
        budgetList.appendChild(li);
    });

    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expense;

    totalIncomeEl.textContent = formatCurrency(income);
    totalExpenseEl.textContent = formatCurrency(expense);
    balanceEl.textContent = formatCurrency(balance);
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveBudget();
}

budgetForm.addEventListener('submit', e => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('amount').value);
    const desc = document.getElementById('desc').value;
    const type = document.getElementById('type').value;

    if (!isNaN(amount) && desc !== '') {
        transactions.push({ amount, desc, type });
        saveBudget();
        budgetForm.reset();
    } else {
        alert("Vui lòng nhập đầy đủ thông tin!");
    }
});

renderBudget();