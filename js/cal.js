let result = document.getElementById("result")
let firstNumber = document.getElementById("first-numb")
let secondNumber = document.getElementById("second-numb")
let operator = document.getElementById("operator")
let calBtn = document.getElementById("cal-btn")

calBtn.addEventListener("click", function (){
    if(operator.value == "multiply") {
        result.textContent = +firstNumber.value * +secondNumber.value;
    }
    else if (operator.value == "add") {
        result.textContent = +firstNumber.value + +secondNumber.value;
    }
    else if (operator.value == "subtract") {
        result.textContent = +firstNumber.value - +secondNumber.value;
    }
    else if (operator.value == "divide") {
        result.textContent = +firstNumber.value / +secondNumber.value;
    }
    else if (operator.value == "") {
        result.textContent = "oga choose operator";
    }
    else {
        result.textContent ="input number";
    }
})