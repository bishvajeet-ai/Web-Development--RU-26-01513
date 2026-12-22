// Separate functions for each calculation
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Error: Division by zero is not allowed";
  }
  return a / b;
}

// Read the inputs and show the result on the page
function showResult(operation) {
  const a = parseFloat(document.getElementById('num1').value);
  const b = parseFloat(document.getElementById('num2').value);
  const resultDiv = document.getElementById('result');

  if (isNaN(a) || isNaN(b)) {
    resultDiv.textContent = "Please enter both numbers";
    return;
  }

  let result;
  if (operation === 'add') result = add(a, b);
  else if (operation === 'subtract') result = subtract(a, b);
  else if (operation === 'multiply') result = multiply(a, b);
  else if (operation === 'divide') result = divide(a, b);

  resultDiv.textContent = "Result: " + result;
}

// Event listeners using addEventListener()
document.getElementById('addBtn').addEventListener('click', () => showResult('add'));
document.getElementById('subBtn').addEventListener('click', () => showResult('subtract'));
document.getElementById('mulBtn').addEventListener('click', () => showResult('multiply'));
document.getElementById('divBtn').addEventListener('click', () => showResult('divide'));