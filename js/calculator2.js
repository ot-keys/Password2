let display1 = document.getElementById("top-dis");
let display2 = document.getElementById("bottom-dis");
let buttons = document.querySelectorAll("button");
let btn1Element = document.querySelectorAll(".op");


btn1Element.forEach( btn => {
    btn.addEventListener("click", function () {
        display1.style.color = "blue";
    })
});

display1.style.color = "white"

let expression = "";

buttons.forEach(btn => {

btn.addEventListener("click", () => {

let value = btn.innerText;

if(value === "="){

try{
expression = eval(expression).toString();
display2.value = expression;
}
catch{
display2.value = "Error";
expression="";
}

}

else if(value === "⌫"){
expression = expression.slice(0,-1);
display1.value = expression;
display2.value ="";

display1.style.color ="white";
}

else if(value === "×"){
expression += "*";
display1.value += "×";
}

else if(value === "÷"){
expression += "/";
display1.value += "÷";
}

else{
expression += value;
display1.value += value;
}

});

});

let acBtn = document.querySelector(".ac")

acBtn.addEventListener("click", function () {
    display1.value ="";
    display2.value ="";
    expression = "";

    display1.style.color ="white";
})

