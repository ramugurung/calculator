function getNumbers(){
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    return [num1,num2];
}


function add(){
    const[a,b] = getNumbers();
    document.getElementById("result").innerText="Result:" + (a+b);
}

function subtract(){
    const[a,b] = getNumbers();
    document.getElementById("result").innerText="Result:" + (a-b);
}

function multiply() {
    const [a, b] = getNumbers();
    document.getElementById("result").innerText = "Result: " + (a * b);
}

function divide() {
    const [a, b] = getNumbers();
    if (b === 0) {
        document.getElementById("result").innerText = "Result: Cannot divide by zero!";
    } else {
        document.getElementById("result").innerText = "Result: " + (a / b);
    }
}