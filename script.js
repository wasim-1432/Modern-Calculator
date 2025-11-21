function press(num) {
    document.getElementById('display').value += num;
}

function calculate() {
    let exp = document.getElementById('display').value;
    if (exp) {
        document.getElementById('display').value = eval(exp);
    }
}

function clearDisplay() {
    document.getElementById('display').value = '';
}
