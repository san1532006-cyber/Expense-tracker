let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
  let desc = document.getElementById("desc").value;
  let amount = Number(document.getElementById("amount").value);

  if (desc === "" || amount === 0) {
    alert("Please enter valid data");
    return;
  }

  let transaction = { desc, amount };
  transactions.push(transaction);

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";

  updateUI();
}

function updateUI() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let balance = 0;

  transactions.forEach((t, index) => {
    balance += t.amount;

    let li = document.createElement("li");
    li.innerHTML = `
      ${t.desc} : ₹${t.amount}
      <button onclick="deleteTransaction(${index})">❌</button>
    `;
    list.appendChild(li);
  });

  document.getElementById("balance").innerText = balance;

  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

// Load data when page opens
updateUI();