let balance = 1000;

const balanceText = document.getElementById("balance");
const amountInput = document.getElementById("amount");
const message = document.getElementById("message");

document.getElementById("deposit").addEventListener("click", function () {
    const amount = Number(amountInput.value);

    if (amount <= 0) {
        message.textContent = "Invalid amount!";
        return;
    }

    balance += amount;
    updateUI("Deposit successful!", "green");
});

document.getElementById("withdraw").addEventListener("click", function () {
    const amount = Number(amountInput.value);

    if (amount <= 0 || amount > balance) {
        message.textContent = "Invalid amount!";
        return;
    }

    balance -= amount;
    updateUI("Withdrawal successful!", "green");
});

function updateUI(msg, color) {
    balanceText.textContent = `Balance: $${balance}`;
    message.textContent = msg;
    message.style.color = color;
    amountInput.value = "";
}
