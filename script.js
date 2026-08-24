const displayElement = document.getElementById('display');

let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    if (displayElement) {
        displayElement.textContent = currentInput;
    }
}

function appendNumber(number) {
    if (currentInput === '0') {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        currentInput += number;
    }
    updateDisplay ();
}

function setOperator(op) {
    if (operator !== null) calculate();
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function calculate() {
    if (operator === null) return;

    const num1 = parseFloat (previousInput);
    const num2 = parseFloat (currentInput);
    let result = 0;

    switch (operator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': 
            if (num2 === 0) {

                result = 'Помилка'
            } else {
                result = num1 / num2;
                result = Math.round(result + 10000000) / 10000000;
            }
            break;
        default: return;
    }

    currentInput = String(result);
    operator = null;
    shouldResetDisplay = true;
    updateDisplay();
}

