const display = document.getElementById('display');
function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
        display.value = result;
        addToHistory(expression + " = " + result);
    } catch {
        display.value = "Error";
    }
}
function addToHistory(text) {
    let history = document.getElementById("history");
    let item = document.createElement("li");
    item.textContent = text;
    history.prepend(item);
}
function toggleHistory() {
    let box = document.getElementById("historyBox");
    if (box.style.display === "none") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}

function square() {
    display.value = Math.pow(Number(display.value), 2);
}

function squareRoot() {
    display.value = Math.sqrt(Number(display.value));
}

function sine() {
    let degree = Number(display.value);
    let radian = degree * Math.PI / 180;
    display.value = Math.sin(radian);
}

function cosine() {
    let degree = Number(display.value);
    let radian = degree * Math.PI / 180;
    display.value = Math.cos(radian);
}

function tangent() {
    let degree = Number(display.value);
    let radian = degree * Math.PI / 180;
    display.value = Math.tan(radian);
}

function logarithm() {
    display.value = Math.log10(Number(display.value));
}

function insertPi() {
    display.value += Math.PI;
}

function power(base, exponent) {
    display.value = Math.pow(Number(base), Number(exponent));
}

function powerPrompt() {
    let base = prompt("Enter base number:");
    let exponent = prompt("Enter exponent:");
    if (base !== null && exponent !== null) {
        power(base, exponent);
    }
}

function toggleTheme() {
    document.body.classList.toggle("light");

}

document.addEventListener("keydown", function(event) {
    const key = event.key;
    if ("0123456789+-*/.".includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }
});