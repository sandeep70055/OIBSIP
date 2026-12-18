
const currentOperand = document.getElementById("currentOperand");
const previousOperand = document.getElementById("previousOperand");
const buttons = document.querySelector(".buttons");

let expression = "";
let resultShown = false;

function addNumber(number) {
    if (resultShown) {
        expression = "";
        resultShown = false;
    }

    const lastNumber = expression.split(/[+\-*/]/).pop();

    if (number === "." && lastNumber.includes(".")) {
        return;
    }

    if (number === "." && lastNumber === "") {
        expression += "0";
    }

    expression += number;
    currentOperand.textContent = expression;
}

function chooseOperator(operator) {
    if (!expression || expression === "Error") {
        return;
    }

    if (/[+\-*/]$/.test(expression)) {
        expression = expression.slice(0, -1);
    }

    expression += operator;
    currentOperand.textContent = expression;
    resultShown = false;
}

function calculate() {
    if (!expression || /[+\-*/.]$/.test(expression)) {
        return;
    }

    try {
        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        previousOperand.textContent = expression + " =";
        expression = String(Number(result.toFixed(8)));
        currentOperand.textContent = expression;
        resultShown = true;
    } catch {
        currentOperand.textContent = "Error";
        expression = "";
        resultShown = true;
    }
}

function clearCalculator() {
    expression = "";
    currentOperand.textContent = "0";
    previousOperand.textContent = "";
    resultShown = false;
}

function deleteNumber() {
    if (resultShown) {
        clearCalculator();
        return;
    }

    expression = expression.slice(0, -1);
    currentOperand.textContent = expression || "0";
}

buttons.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        addNumber(button.dataset.number);
    }

    if (button.dataset.operator !== undefined) {
        chooseOperator(button.dataset.operator);
    }

    if (button.dataset.action === "calculate") {
        calculate();
    }

    if (button.dataset.action === "clear") {
        clearCalculator();
    }

    if (button.dataset.action === "delete") {
        deleteNumber();
    }
});



document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        addNumber(key);
    }

    if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteNumber();
    }

    if (key === "Escape") {
        clearCalculator();
    }
});
