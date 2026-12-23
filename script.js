// Calculate button
function calculate() {
  var income = Number(document.getElementById("income").value);
  var expense = Number(document.getElementById("expense").value);
  var result = document.getElementById("result");

  if (income <= 0 || expense < 0) {
    result.textContent = "Please enter a correct income and expense.";
    return;
  }

  var left = income - expense;
  var message = left >= 0
    ? "Money left: Rs " + left
    : "You are over budget by Rs " + (-left);

  message += "\nSuggested needs (50%): Rs " + Math.round(income * 0.5);
  message += "\nSuggested wants (30%): Rs " + Math.round(income * 0.3);
  message += "\nSuggested savings (20%): Rs " + Math.round(income * 0.2);

  result.textContent = message;
}

// Reset button
function resetForm() {
  document.getElementById("income").value = "";
  document.getElementById("expense").value = "";
  document.getElementById("result").textContent = "";
}
