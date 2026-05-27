let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

function addExpense() {

    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (name === "" || amount === "" || category === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    let expense = {
        name: name,
        amount: parseFloat(amount),
        category: category,
        date: date
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

    clearFields();
}

function displayExpenses() {

    let expenseList = document.getElementById("expense-list");

    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {

        total += expense.amount;

        let row = `
            <tr>
                <td>${expense.name}</td>
                <td>₹${expense.amount}</td>
                <td>${expense.category}</td>
                <td>${expense.date}</td>
                <td>
                    <button class="delete-btn"
                    onclick="deleteExpense(${index})">
                    Delete
                    </button>
                </td>
            </tr>
        `;

        expenseList.innerHTML += row;
    });

    document.getElementById("total").innerText = total;
}

function deleteExpense(index) {

    expenses.splice(index, 1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();
}

function clearFields() {

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
}