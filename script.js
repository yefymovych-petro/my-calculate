const display = document.getElementById('display');

/**
 * Функція додає символ на екран при натисканні на кнопки цифр чи операцій.
 */
function appendValue(input) {
    // Якщо перед цим була помилка, очищаємо екран перед новим вводом
    if (display.value === 'Помилка') {
        display.value = '';
    }
    display.value += input;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        if (display.value !== '') {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = 'Помилка';
    }
}

